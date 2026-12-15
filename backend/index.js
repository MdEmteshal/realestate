// index.js
// Here we build the Express app: attach middleware and register routes.
// Starting the server is handled by server.js (kept separate for clarity).

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const propertyRoutes = require("./routes/propertyRoutes");
const messageRoutes = require("./routes/messageRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

// Middleware
app.use(cors({
    origin: ["https://realestate-india.onrender.com", "http://localhost:5173"],
    credentials: true,
  })); // allow requests from the frontend (different port)
app.use(express.json()); // parse JSON body

// Test route - is the server alive?
app.get("/", (req, res) => {
  res.json({ message: "RealEstate API is running" });
});

// Main routes
app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/messages", messageRoutes);

// Error handling (at the very end)
app.use(notFound);
app.use(errorHandler);

module.exports = app;
