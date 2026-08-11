// config/db.js
// A simple function to connect to MongoDB using mongoose.

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // MONGO_URI comes from the .env file
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.log(`MongoDB connection error: ${error.message}`);
    // If the DB fails to connect, stop the app
    process.exit(1);
  }
};

module.exports = connectDB;
