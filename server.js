const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// connect database
connectDB();

// routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/posts", require("./routes/post"));

const PORT = process.env.PORT || 5000;
app.get("/", (req, res) => {
    res.send(`
        <h1>Instagram Backend Server</h1>
        <p>Server is running successfully on localhost:5000</p>
        <p>MongoDB Connected Successfully</p>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});