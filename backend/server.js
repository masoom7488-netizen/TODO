const express = require('express');
const cors = require('cors');
const path = require('path'); // 1. Add this line
const db = require('./config/db');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const todoRoutes = require('./routes/todoRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend'))); // 2. Add this line

app.use('/api', authRoutes);
app.use('/api', todoRoutes);

// 3. Update the root route to serve index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Test Route
app.get('/api/test', (req, res) => {
    res.json({ message: "Server is working perfectly!" });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});