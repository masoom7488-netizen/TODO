const db = require('../config/db');

exports.getAllTodos = async (req, res) => {
    try {
        const result = await db.query(
            'SELECT * FROM todos WHERE user_id = $1 ORDER BY created_at DESC',[req.userId]
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({
            error: "Server error while fetching todos."
        })
    }
}


exports.createTodo = async (req, res) => {
    const { task } = req.body;

    if (!task) {
        return res.status(400).json({
            error: "Task content cannot be empty."
        })
    }

    try {
        const result = await db.query(
            'INSERT INTO todos (user_id, task) VALUES ($1, $2) RETURNING *', [req.userId, task]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({
            error: "Server error while creating todo"
        })
    }
}


exports.updateTodo = async (req, res) => {
    const { id } = req.params;
    const { is_completed } = req.body;

    try {

        const todoCheck = await db.query('SELECT * FROM todos WHERE id = $1 AND user_id = $2', [id, req.userId]);

        if (todoCheck.rows.length === 0) {
            return res.status(404).json({
                error: "Todo not found or unauthorized."
            })
        }

        const result = await db.query(
            'UPDATE todos SET is_completed = $1 WHERE id = $2 RETURNING *',
            [is_completed, id]
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({
            error: "Server error while updating todo."
        })
    }
}



exports.deleteTodo = async (req, res) => {
    const { id } = req.params;

    try {
        const result = await db.query('DELETE FROM todos WHERE id = $1 AND user_id = $2', [id, req.userId]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: "Todo not found or unauthorized."
            })
        }

        res.json({
            message: "Todo deleted successfully!"
        })
    } catch (err) {
        console.error(err);
        res.status(500).json({
            error: "Server error while deleting todo."
        })
    }
}