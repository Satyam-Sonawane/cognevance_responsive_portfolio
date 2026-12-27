const express = require("express");
const { rateLimit } = require("express-rate-limit");
const Contact = require("../models/Contact");

const router = express.Router();
const emailPattern = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
const contactRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    handler(req, res) {
        res.status(429).json({
            success: false,
            message: "Too many contact submissions. Please try again later."
        });
    }
});

router.post("/", contactRateLimit, async (req, res) => {
    const { name, email, message } = req.body || {};

    if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            success: false,
            message: "Please enter your name."
        });
    }

    const normalizedName = name.trim();
    if (normalizedName.length > 100) {
        return res.status(400).json({
            success: false,
            message: "Name must be 100 characters or fewer."
        });
    }

    if (/[\u0000-\u001f\u007f]/.test(normalizedName)) {
        return res.status(400).json({
            success: false,
            message: "Name contains invalid characters."
        });
    }

    if (typeof email !== "string" || !email.trim()) {
        return res.status(400).json({
            success: false,
            message: "Please enter your email address."
        });
    }

    const normalizedEmail = email.trim();
    if (normalizedEmail.length > 254 || !emailPattern.test(normalizedEmail)) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid email address."
        });
    }

    if (typeof message !== "string" || !message.trim()) {
        return res.status(400).json({
            success: false,
            message: "Please enter a message."
        });
    }

    const normalizedMessage = message.trim();
    if (normalizedMessage.length > 5000) {
        return res.status(400).json({
            success: false,
            message: "Message must be 5000 characters or fewer."
        });
    }

    if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(normalizedMessage)) {
        return res.status(400).json({
            success: false,
            message: "Message contains invalid characters."
        });
    }

    try {
        await Contact.create({
            name: normalizedName,
            email: normalizedEmail,
            message: normalizedMessage
        });

        return res.status(201).json({
            success: true,
            message: "Contact message saved successfully."
        });
    } catch (error) {
        console.error("Failed to save contact message:", error.name || "Error");
        return res.status(500).json({
            success: false,
            message: "Unable to save contact message."
        });
    }
});

module.exports = router;
