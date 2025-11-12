// server/index.js

import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

// Load environment variables
dotenv.config();

// Create Express app
const app = express();

//connect to mongodb
import DBconnect from "./config/Dbconfig.js";
DBconnect();

// Middlewares
app.use(express.json()); // To parse JSON bodies
app.use(express.urlencoded({ extended: true })); // For form data
app.use(cookieParser()); // For cookies

// CORS Configuration (frontend origin can be adjusted)
app.use(cors({
    origin: "http://localhost:5173", // Replace with your frontend URL
    credentials: true
}));

// Basic test route
app.get("/", (req, res) => {
    res.send("🚀 Backend is running...");
});

//user routes
import userRoutes from "./routes/user.routes.js";
app.use("/api/user", userRoutes);


//task routes
import taskRoutes from "./routes/task.routes.js";
app.use("/api/task", taskRoutes);


// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🔥 Server listening on http://localhost:${PORT}`);
});
