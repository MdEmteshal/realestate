// utils/generateToken.js
// Create a JWT token after a user logs in or signs up.
// The frontend saves this token and sends it with every request.

const jwt = require("jsonwebtoken");

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "7d", // valid for 7 days
  });
};

module.exports = generateToken;
