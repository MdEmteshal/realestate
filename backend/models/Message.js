// models/Message.js
// A buyer can message a broker about a property.
// Each message has: who sent it, who received it, which property, and the text.

const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    // The person sending the message (usually the buyer)
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // The person receiving the message (usually the broker)
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // Which property this conversation is about
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Message", messageSchema);
