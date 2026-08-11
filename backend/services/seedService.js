// services/seedService.js
// A helper that creates demo data. Useful during a college presentation.
// Command: `npm run seed` (the script is in package.json).
// It clears the old data and creates 2 brokers, 1 buyer and some properties.

const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("../config/db");
const User = require("../models/User");
const Property = require("../models/Property");
const Message = require("../models/Message");

dotenv.config();

const seed = async () => {
  try {
    await connectDB();

    // Clear the old data
    await User.deleteMany();
    await Property.deleteMany();
    await Message.deleteMany();
    console.log("Old data cleared");

    // Two brokers
    const broker1 = await User.create({
      name: "Ramesh Estates",
      email: "ramesh@broker.com",
      password: "123456",
      role: "broker",
      phone: "9876543210",
    });

    const broker2 = await User.create({
      name: "Sunita Realty",
      email: "sunita@broker.com",
      password: "123456",
      role: "broker",
      phone: "9123456780",
    });

    // One buyer
    const buyer = await User.create({
      name: "Amit Buyer",
      email: "amit@buyer.com",
      password: "123456",
      role: "buyer",
      phone: "9000000000",
    });

    // Some properties (the second one is assigned to the buyer as SOLD)
    const [flat, house, land] = await Property.create([
      {
        title: "2BHK Flat near Patna Junction",
        type: "flat",
        description: "Fully furnished, 2nd floor, park facing.",
        price: 4500000,
        location: "Patna, Bihar",
        image:
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
        contactNumber: broker1.phone,
        owner: broker1._id,
      },
      {
        title: "Independent House with Garden",
        type: "home",
        description: "3BHK, car parking, 24x7 water supply.",
        price: 8500000,
        location: "Boring Road, Patna",
        image:
          "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800",
        contactNumber: broker1.phone,
        owner: broker1._id,
      },
      {
        title: "Open Plot / Land for Sale",
        type: "land",
        description: "2000 sq ft, corner plot, clear title.",
        price: 3000000,
        location: "Danapur, Patna",
        image:
          "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
        contactNumber: broker2.phone,
        owner: broker2._id,
      },
    ]);

    // One chat (buyer <-> broker1) about the flat - a two-way demo
    await Message.create([
      {
        sender: buyer._id,
        receiver: broker1._id,
        property: flat._id,
        text: "Hello, is this 2BHK flat still available?",
      },
      {
        sender: broker1._id,
        receiver: buyer._id,
        property: flat._id,
        text: "Yes, it is available. When would you like to visit?",
      },
    ]);

    // One deal already locked (house assigned to the buyer) - a "My Deals" demo
    house.isSold = true;
    house.soldTo = buyer._id;
    await house.save();

    console.log("Demo data created!");
    console.log("----------------------------------------");
    console.log("Broker login : ramesh@broker.com / 123456");
    console.log("Buyer  login : amit@buyer.com   / 123456");
    console.log("----------------------------------------");

    process.exit(0);
  } catch (error) {
    console.log("Seed error:", error.message);
    process.exit(1);
  }
};

seed();
