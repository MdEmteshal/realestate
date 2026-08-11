// routes/propertyRoutes.js
// Property-related endpoints.
// A buyer can only read; a broker can add/edit/delete/sold.

const express = require("express");
const router = express.Router();

const {
  getAllProperties,
  getPropertyById,
  getMyProperties,
  createProperty,
  updateProperty,
  markAsSold,
  deleteProperty,
  getAssignedProperties,
} = require("../controllers/propertyController");

const { protect, brokerOnly } = require("../middleware/authMiddleware");

// Public (anyone can see available listings)
router.get("/", getAllProperties);

// The broker's own listings (kept before :id so "mine" isn't read as an id)
router.get("/mine/list", protect, brokerOnly, getMyProperties);

// The buyer's assigned deals (also kept before :id)
router.get("/assigned/list", protect, getAssignedProperties);

// Details of one property
router.get("/:id", getPropertyById);

// Broker only actions
router.post("/", protect, brokerOnly, createProperty);
router.put("/:id", protect, brokerOnly, updateProperty);
router.patch("/:id/sold", protect, brokerOnly, markAsSold);
router.delete("/:id", protect, brokerOnly, deleteProperty);

module.exports = router;
