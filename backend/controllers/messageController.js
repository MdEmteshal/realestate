// controllers/messageController.js
// Two-way chat: both buyer and broker can message each other.
// - sendMessage      : send a message (to receiver if given, else the property's broker)
// - getThreads       : list of all my conversations (each broker/buyer + property is a thread)
// - getConversation  : all messages of one thread (in chat order)
// - getPropertyBuyers: which buyers messaged about this property (for sold assignment)

const Message = require("../models/Message");
const Property = require("../models/Property");

// @desc   Send a message
// @route  POST /api/messages
// Body: { propertyId, text, receiverId? }
// If no receiverId, it goes to the property's owner (broker).
const sendMessage = async (req, res) => {
  try {
    const { propertyId, text, receiverId } = req.body;

    if (!propertyId || !text) {
      return res.status(400).json({ message: "Property and text required" });
    }

    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    // If a receiver is given, send to them (broker -> buyer reply),
    // otherwise default to the property's broker (buyer -> broker).
    const receiver = receiverId || property.owner;

    const message = await Message.create({
      sender: req.user._id,
      receiver,
      property: propertyId,
      text,
    });

    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   List of my conversations (chat inbox)
// @route  GET /api/messages/threads
// One thread per (property + other user), with its last message.
const getThreads = async (req, res) => {
  try {
    const me = req.user._id.toString();

    const messages = await Message.find({
      $or: [{ sender: req.user._id }, { receiver: req.user._id }],
    })
      .populate("sender", "name role")
      .populate("receiver", "name role")
      .populate("property", "title")
      .sort({ createdAt: -1 }); // newest first

    // Group by property + other user. Keep only the first (latest) message.
    const threadsMap = new Map();

    for (const m of messages) {
      if (!m.property) continue; // property was deleted, so skip

      // "other user" = the one who is not me
      const other =
        m.sender._id.toString() === me ? m.receiver : m.sender;

      const key = m.property._id.toString() + "-" + other._id.toString();

      if (!threadsMap.has(key)) {
        threadsMap.set(key, {
          property: m.property, // { _id, title }
          otherUser: other, // { _id, name, role }
          lastText: m.text,
          lastAt: m.createdAt,
        });
      }
    }

    res.json(Array.from(threadsMap.values()));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   All messages of one thread (chat order: oldest -> newest)
// @route  GET /api/messages/conversation/:propertyId/:otherUserId
const getConversation = async (req, res) => {
  try {
    const { propertyId, otherUserId } = req.params;

    const messages = await Message.find({
      property: propertyId,
      $or: [
        { sender: req.user._id, receiver: otherUserId },
        { sender: otherUserId, receiver: req.user._id },
      ],
    })
      .populate("sender", "name")
      .populate("receiver", "name")
      .sort({ createdAt: 1 }); // oldest on top, newest at the bottom

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Which buyers messaged about this property
// @route  GET /api/messages/property/:propertyId/buyers
// When marking as sold, the broker picks a buyer from this list.
const getPropertyBuyers = async (req, res) => {
  try {
    const messages = await Message.find({ property: req.params.propertyId })
      .populate("sender", "name role");

    // Distinct buyers (role = buyer) who sent a message
    const map = new Map();
    for (const m of messages) {
      if (m.sender.role === "buyer") {
        map.set(m.sender._id.toString(), {
          _id: m.sender._id,
          name: m.sender.name,
        });
      }
    }

    res.json(Array.from(map.values()));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  sendMessage,
  getThreads,
  getConversation,
  getPropertyBuyers,
};
