const express = require('express');
const userRoutes = require('./routes/user.routes');

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);

// Root route for testing
app.get('/', (req, res) => {
    res.send('API is running...');
});

module.exports = app;
