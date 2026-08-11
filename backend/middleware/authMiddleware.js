// middleware/authMiddleware.js
// Two things live here:
// 1. protect    -> check that the user is logged in (has a valid token)
// 2. brokerOnly -> check that the user's role is "broker"

const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Login check
const protect = async (req, res, next) => {
  let token;

  // The token comes in the "Authorization: Bearer <token>" header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      // Verify the token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Load the user from the DB (without the password) and attach to req
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(401).json({ message: "User not found" });
      }

      return next();
    } catch (error) {
      return res.status(401).json({ message: "Token invalid or expired" });
    }
  }

  return res.status(401).json({ message: "Not logged in, no token" });
};

// Broker only
const brokerOnly = (req, res, next) => {
  if (req.user && req.user.role === "broker") {
    return next();
  }
  return res.status(403).json({ message: "Only brokers can do this" });
};

module.exports = { protect, brokerOnly };
