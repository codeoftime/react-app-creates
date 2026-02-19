const express = require("express");
const mongoose = require('mongoose');
const dotenv = require("dotenv");
const connectDB = require("./config/connectDB");
const userRoutes  = require("./routes/userRoutes");
const cors = require("cors");

dotenv.config();
connectDB();

const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);

app.get("/",(req,res) => {
    res.send("API Running");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});