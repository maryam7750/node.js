const express = require('express');
const app = express();

app.use(express.json());

app.get('/users', (req, res) => {
    res.status(200).json({
        message: "Users found successfully",
        users: [
            { id: 1, name: "Amiira" },
            { id: 2, name: "Ahmed" }
        ]
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});