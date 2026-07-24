const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const requestId = require("./middleware/requestId");
const limiter = require("./middleware/rateLimiter");
const errorHandler = require("./middleware/errorHandler");

const auditRoutes = require("./routes/auditRoutes");
const historyRoutes = require("./routes/historyRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(requestId);
app.use(limiter);

// Root Route
app.get("/", (req, res) => {
    res.json({
        message: "Page Pulse API Running"
    });
});

// Health Check
app.get("/health", (req, res) => {
    res.json({
        status: "OK"
    });
});

// API Routes
app.use("/api/audit", auditRoutes);
app.use("/api/history", historyRoutes);

// Global Error Handler (Keep this LAST)
app.use(errorHandler);

module.exports = app;