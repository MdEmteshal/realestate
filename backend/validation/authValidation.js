// validation/authValidation.js
// Very simple validation (without any extra library).
// Here we only check whether the required fields are present.

// Validation for signup
const validateSignup = ({ name, email, password, role }) => {
  const errors = [];

  if (!name || name.trim() === "") errors.push("Name is required");
  if (!email || !email.includes("@")) errors.push("Valid email is required");
  if (!password || password.length < 6)
    errors.push("Password must be at least 6 characters");
  if (!["broker", "buyer"].includes(role))
    errors.push("Role must be broker or buyer");

  return errors; // empty array = no errors
};

// Validation for login
const validateLogin = ({ email, password }) => {
  const errors = [];

  if (!email || !email.includes("@")) errors.push("Valid email is required");
  if (!password) errors.push("Password is required");

  return errors;
};

module.exports = { validateSignup, validateLogin };
