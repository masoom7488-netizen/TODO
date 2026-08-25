const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


//Sign up
exports.signup = async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            error: "Please enter all field"
        })
    }

    try {
        const userCheck = await db.query('SELECT * FROM users WHERE username = $1', [username]);

        if (userCheck.rows.length > 0) {
            return res.status(400).json({
                error: "Username already taken."
            })
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const newUser = await db.query(
            'INSERT INTO users (username, password_hash) VALUES ($1, $2) RETURNING id, username', [username, passwordHash]
        );

        res.status(201).json({
            message: "User registered successfully!",
            user: newUser.rows[0]
        })
    } catch (err) {
        console.error(err);
        res.status(500).json({
            error: "Server error during registration."
        });
    }
}

//sign in

exports.signin = async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            error: "Please enter valid input!"
        })
    }
    console.log("Hi everyone")
    console.log(process.env.JWT_SECRET);

    try {
        const result = await db.query('SELECT * FROM users WHERE username = $1', [username]);

        if (result.rows.length === 0) {
            return res.status(400).json({
                error: "Invalid Credentials."
            })
        }

        const user = result.rows[0];

        console.log(password);
        console.log(user.password_hash);

        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(400).json({
                error: "Invalid credentials"
            })
        }

        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({
            token,
            user: {
                id: user.id,
                username: user.username
            }
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error during sign in." });
    }
   
};