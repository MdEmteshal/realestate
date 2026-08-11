// routes/authRoutes.js
// All auth-related endpoints.

const express = require("express");
const router = express.Router();

const { signup, login, getMe } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

// Public routes (no login required)
router.post("/signup", signup);
router.post("/login", login);

// Private route (after login)
router.get("/me", protect, getMe);

module.exports = router;
