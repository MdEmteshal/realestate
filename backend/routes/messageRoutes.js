// routes/messageRoutes.js
// All chat endpoints. Login is required for all of them.

const express = require("express");
const router = express.Router();

const {
  sendMessage,
  getThreads,
  getConversation,
  getPropertyBuyers,
} = require("../controllers/messageController");
const { protect } = require("../middleware/authMiddleware");

// Send a message
router.post("/", protect, sendMessage);

// My conversation list (inbox)
router.get("/threads", protect, getThreads);

// Messages of one thread
router.get("/conversation/:propertyId/:otherUserId", protect, getConversation);

// Which buyers messaged about a property (for sold assignment)
router.get("/property/:propertyId/buyers", protect, getPropertyBuyers);

module.exports = router;
