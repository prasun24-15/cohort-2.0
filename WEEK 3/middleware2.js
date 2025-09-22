const express = require('express');
const app = express();

app.use(express.json());

app.post("/health-checkup", (req, res) => {
    const kidneys = req.body.kidneys;
    const kidneyLength = kidneys.length;
    res.send("Your kidney length is " + kidneyLength);
});

// Global error handler
app.use((error, req, res, next) => {
    res.status(500).send("An internal server error occurred");
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
