// models/User.js
// The User schema. A user is either a "broker" or a "buyer".
// Before saving the password we hash it (bcrypt).

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true, // one account per email
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    // Only two roles are allowed: broker or buyer
    role: {
      type: String,
      enum: ["broker", "buyer"],
      required: true,
    },
    // Broker's contact number (a buyer will call/text this)
    phone: {
      type: String,
      default: "",
    },
  },
  { timestamps: true } // createdAt / updatedAt are added automatically
);

// Hash the password before saving
userSchema.pre("save", async function (next) {
  // If the password did not change, do not hash it again
  if (!this.isModified("password")) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Helper to compare passwords at login time
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
