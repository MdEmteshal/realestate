// models/Property.js
// Property = the thing a broker wants to sell (home / land / flat).
// Each property belongs to a broker (the owner field).

const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    // Type of property - home, land or flat
    type: {
      type: String,
      enum: ["home", "land", "flat"],
      required: true,
    },
    description: {
      type: String,
      default: "",
    },
    price: {
      type: Number,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    // To keep things simple we store the image URL (no file upload).
    image: {
      type: String,
      default: "",
    },
    // Broker's contact number - the buyer can see this and call
    contactNumber: {
      type: String,
      required: true,
    },
    // Which broker added this
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // Is the deal done? If true the buyer sees "SOLD"
    // and it will not appear in the default listing.
    isSold: {
      type: Boolean,
      default: false,
    },
    // Which buyer was the deal closed with? (the broker assigns this)
    // This property shows up in that buyer's "My Deals".
    soldTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Property", propertySchema);
