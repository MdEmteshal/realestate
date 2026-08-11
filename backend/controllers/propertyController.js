// controllers/propertyController.js
// The full property CRUD lives here.
// - Broker: add / update / delete / mark-as-sold their own properties
// - Buyer:  sees all available (unsold) properties

const Property = require("../models/Property");

// @desc   All available properties (for the buyer)
// @route  GET /api/properties
// Note: by default only UNSOLD properties are shown.
const getAllProperties = async (req, res) => {
  try {
    const properties = await Property.find({ isSold: false })
      .populate("owner", "name email phone") // also pull the broker's details
      .sort({ createdAt: -1 }); // newest first

    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Full details of one property
// @route  GET /api/properties/:id
const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate(
      "owner",
      "name email phone"
    );

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Only my (the broker's) properties
// @route  GET /api/properties/mine/list
const getMyProperties = async (req, res) => {
  try {
    // Here we show both sold + unsold because the broker manages everything.
    // Also populate soldTo so we can show "Sold to <name>" on the card.
    const properties = await Property.find({ owner: req.user._id })
      .populate("soldTo", "name email")
      .sort({ createdAt: -1 });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Add a new property (broker only)
// @route  POST /api/properties
const createProperty = async (req, res) => {
  try {
    const { title, type, description, price, location, image, contactNumber } =
      req.body;

    // Check required fields
    if (!title || !type || !price || !location || !contactNumber) {
      return res
        .status(400)
        .json({ message: "Please fill all required fields" });
    }

    const property = await Property.create({
      title,
      type,
      description,
      price,
      location,
      image,
      contactNumber,
      owner: req.user._id, // the logged-in broker
    });

    res.status(201).json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Update a property (only its owner broker)
// @route  PUT /api/properties/:id
const updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    // Only the owner can edit
    if (property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not allowed to edit this" });
    }

    // Update whichever fields were sent
    const fields = [
      "title",
      "type",
      "description",
      "price",
      "location",
      "image",
      "contactNumber",
    ];
    fields.forEach((f) => {
      if (req.body[f] !== undefined) property[f] = req.body[f];
    });

    const updated = await property.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Lock the deal / mark as SOLD (only the owner broker)
// @route  PATCH /api/properties/:id/sold
// Body contains { buyerId } - the buyer the deal was closed with.
// Once SOLD, the property disappears from the buyer listings and moves
// into that buyer's "My Deals".
const markAsSold = async (req, res) => {
  try {
    const { buyerId } = req.body;
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }
    if (property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not allowed" });
    }

    // Toggle: if available -> SOLD (assign the buyer), otherwise -> available again
    if (!property.isSold) {
      property.isSold = true;
      property.soldTo = buyerId || null; // assign the buyer of the deal
    } else {
      property.isSold = false;
      property.soldTo = null; // back to available -> remove the assignment
    }
    await property.save();

    // Send the soldTo details back too
    const populated = await property.populate("soldTo", "name email");

    res.json({
      message: property.isSold ? "Deal locked (SOLD)" : "Property available again",
      property: populated,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   The buyer's own deals (properties assigned to them)
// @route  GET /api/properties/assigned/list
const getAssignedProperties = async (req, res) => {
  try {
    const properties = await Property.find({ soldTo: req.user._id })
      .populate("owner", "name email phone") // the broker's details
      .sort({ updatedAt: -1 });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Delete a property (only the owner broker)
// @route  DELETE /api/properties/:id
const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }
    if (property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await property.deleteOne();
    res.json({ message: "Property deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllProperties,
  getPropertyById,
  getMyProperties,
  createProperty,
  updateProperty,
  markAsSold,
  deleteProperty,
  getAssignedProperties,
};
