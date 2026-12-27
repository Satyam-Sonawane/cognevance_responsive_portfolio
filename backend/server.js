
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const mongoose = require("mongoose");
require("dotenv").config();
const contactRoutes = require("./routes/contactRoutes");

const app = express();

const allowedOrigins = [
    process.env.FRONTEND_ORIGIN,
    ...(process.env.NODE_ENV === "production" ? [] : ["http://localhost:5173"])
].filter(Boolean);

app.use(helmet());
app.use(cors({
    origin(origin, callback) {
        callback(null, !origin || allowedOrigins.includes(origin));
    }
}));
app.use(express.json({ limit: "10kb" }));
app.use("/api/contact", contactRoutes);

app.get("/", (req, res) => {
    res.send("Portfolio backend is running!");
});

app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    const status = error.status === 413
        ? 413
        : error instanceof SyntaxError && error.status === 400
            ? 400
            : 500;

    if (status === 500) {
        console.error("Unhandled request error:", error.name || "Error");
    }

    return res.status(status).json({
        success: false,
        message: status === 413
            ? "Request body is too large."
            : status === 400
                ? "Invalid JSON request body."
                : "An unexpected error occurred."
    });
});

async function startServer() {
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is not configured in the environment.");
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully!");

    const port = process.env.PORT || 5000;
    app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });
}

startServer().catch((error) => {
    const reason = error.message === "MONGO_URI is not configured in the environment."
        ? "MONGO_URI is not configured."
        : error.name || "Error";
    console.error("Server startup failed:", reason);
    process.exitCode = 1;
});
