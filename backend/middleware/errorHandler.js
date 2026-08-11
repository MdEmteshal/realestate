// middleware/errorHandler.js
// If any route is not found or an error occurs, it is handled here.
// This keeps us safe even outside the try/catch of each controller.

// Route not found (404)
const notFound = (req, res, next) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
};

// General error
const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message || "Something went wrong",
  });
};

module.exports = { notFound, errorHandler };
