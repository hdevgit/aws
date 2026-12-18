import express from "express";
import dotenv from "dotenv"

dotenv.config()
const app = express();
const PORT = process.env.PORT || 5600;

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Express Server"
    });
});

app.get("/api/hello", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Hello! Guys Chai Pilo Pape Khalo"
    });
});

// Server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});