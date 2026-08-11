// controllers/authController.js
// This holds the full authentication logic: signup, login and "my profile".
// Kept simple - no OTP, just email + password.

const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const { validateSignup, validateLogin } = require("../validation/authValidation");

// @desc   Create a new user (broker or buyer)
// @route  POST /api/auth/signup
const signup = async (req, res) => {
  try {
    const { name, email, password, role, phone } = req.body;

    // 1. Basic validation
    const errors = validateSignup({ name, email, password, role });
    if (errors.length > 0) {
      return res.status(400).json({ message: errors.join(", ") });
    }

    // 2. Does this email already exist?
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // 3. Create the user (the password is hashed automatically in the model)
    const user = await User.create({ name, email, password, role, phone });

    // 4. Send back the user data along with a token
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   User login
// @route  POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Basic validation
    const errors = validateLogin({ email, password });
    if (errors.length > 0) {
      return res.status(400).json({ message: errors.join(", ") });
    }

    // 2. Find the user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // 3. Check the password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // 4. All good - send data with a token
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Get my profile (after login)
// @route  GET /api/auth/me
const getMe = async (req, res) => {
  // req.user comes from the middleware
  res.json(req.user);
};

module.exports = { signup, login, getMe };
