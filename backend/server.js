const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let transactions = [];

app.post("/transactions", (req, res) => {
    const {amount, description } = req.body;

    if (!amount || !description) {
        return resizeTo.status(400).json({ error: "Invalid input"});
    }

    const transaction = {
        id: Date.now(),
        amount,
        description
    };

    transactions.push(transaction);

    res.status(201).json(transaction);
});

app.get("transactions", (req, res) => {
    res.json(transactions);
});

app.listen(3001, () => {
    console.log("Server is running on port 3001");
});