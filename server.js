
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

// =================================
// MIDDLEWARE
// =================================

app.use(cors());
app.use(express.json());

// =================================
// HOME ROUTE
// =================================

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Student Management REST API is running!"
    });
});

// =================================
// DATABASE CONNECTION TEST
// =================================

app.get("/api/db-test", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT 1 AS result");

        res.status(200).json({
            success: true,
            message: "MySQL connected successfully!",
            data: rows
        });
    } catch (error) {
        console.error("Database test error:", error.message);

        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

// =================================
// STUDENT CRUD ROUTES
// =================================

app.use("/api/students", studentRoutes);

// =================================
// 404 - ROUTE NOT FOUND
// =================================

app.use((req, res, next) => {
    const error = new Error("Route not found");
    error.statusCode = 404;
    next(error);
});

// =================================
// CENTRALIZED ERROR HANDLING
// =================================

app.use(errorMiddleware);

// =================================
// START SERVER
// =================================

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await db.query("SELECT 1");

        console.log("MySQL connected successfully!");

        app.listen(PORT, () => {
            console.log("--------------------------------");
            console.log("Student Management REST API");
            console.log(`Server running on port ${PORT}`);
            console.log(`API URL: http://localhost:${PORT}`);
            console.log("--------------------------------");
        });

    } catch (error) {
        console.error("MySQL connection failed:", error.message);
        process.exit(1);
    }
}

startServer();
