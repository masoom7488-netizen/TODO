const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todoControllers');
const auth = require('../middleware/authMiddleware');

router.get('/todos', auth, todoController.getAllTodos);
router.post('/todos', auth, todoController.createTodo);
router.put('/todos/:id', auth, todoController.updateTodo);
router.delete('/todos/:id', auth, todoController.deleteTodo);

module.exports = router;