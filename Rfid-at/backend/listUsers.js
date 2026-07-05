require('dotenv').config();
const mongoose = require("mongoose");
const User = require("./models/User");

async function listUsers() {
  try {
    const MONGO = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/rfid-attendance";
    await mongoose.connect(MONGO);
    console.log("Connected to MongoDB");

    const users = await User.find({}, 'email role studentId name');
    console.log("\nExisting Users:");
    users.forEach(user => {
      console.log(`\nEmail: ${user.email}`);
      console.log(`Role: ${user.role}`);
      console.log(`Name: ${user.name}`);
      console.log(`Student ID: ${user.studentId}`);
      console.log("------------------------");
    });
  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

listUsers();