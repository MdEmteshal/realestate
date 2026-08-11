// server.js
// This file only starts the server:
// 1. Load .env
// 2. Connect to the DB
// 3. Let the Express app listen

const dotenv = require("dotenv");
dotenv.config();

const connectDB = require("./config/db");
const app = require("./index");

const PORT = process.env.PORT || 5000;

// Connect the DB first, then start the server
connectDB();

app.listen(PORT, () => {
  console.log("========================================");
  console.log(`Server ready at http://localhost:${PORT}`);
  console.log("========================================");
});
