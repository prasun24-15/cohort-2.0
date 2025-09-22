const express = require('express');
const app = express();

app.use(express.json());

function userMiddleware(req, res, next) {
    const username = req.headers.username;
    const pass = req.headers.password;

    if (username === 'admin' && pass === '123456') {
        next();
    } else {
        res.status(401).send('Unauthorized');
    }
}

function kidneyMiddleware(req, res, next) {
    const kidneyId = parseInt(req.query.kidneyId); // convert to number
    if (kidneyId !== 1 && kidneyId !== 2) {
        res.status(401).send('Invalid Kidney ID');
    } else {
        next();
    }
}

app.get('/', userMiddleware, kidneyMiddleware, (req, res) => {
    res.send('Welcome to the app');
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
