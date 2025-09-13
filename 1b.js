const express = require('express');
const app = express();

// 1. Main Route
app.get('/', (req, res) => {
    res.send('Welcome to the Home Page!');
});

// 2. Router (Modular Routing)
const userRouter = express.Router();

// 3. Router Parameters -> /users/:userId
userRouter.get('/:userId', (req, res) => {
    const userId = req.params.userId;
    res.send(`User Profile Page for User ID: ${userId}`);
});

// 4. Query Parameters -> /users/search/data?name=John&page=2
userRouter.get('/search/data', (req, res) => {
    const name = req.query.name || 'Unknown';
    const page = req.query.page || 1;
    res.send(`Searching for users with name: ${name}, Page: ${page}`);
});

// 5. URL Building
app.get('/build-url', (req, res) => {
    const profileUrl = `/users/42`;
    const searchUrl = `/users/search/data?name=Alice&page=3`;
    res.send(`Profile URL: ${profileUrl} <br> Search URL: ${searchUrl}`);
});

// Register the user router with prefix /users
app.use('/users', userRouter);

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
