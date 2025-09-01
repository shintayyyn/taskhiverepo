const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected Successfully!");
  } catch (err) {
    console.error("Database connection failed", err);
  }
}

module.exports = connectDB;
