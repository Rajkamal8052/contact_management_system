
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

// Authentication Routes
app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/contacts", require("./routes/contactRoutes"));

// Home API
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Contact Management API is running!"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
