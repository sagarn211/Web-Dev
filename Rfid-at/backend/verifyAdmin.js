require('dotenv').config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function verifyAdmin() {
  try {
    const MONGO = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/attendanceDB";
    await mongoose.connect(MONGO);
    console.log("Connected to MongoDB");

    const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
    
    const admin = await User.findOne({ email: adminEmail });
    
    if (admin) {
      console.log("Admin user found:");
      console.log("Email:", admin.email);
      console.log("Role:", admin.role);
      console.log("StudentId:", admin.studentId);
      console.log("Has password:", !!admin.password);
    } else {
      console.log("No admin user found with email:", adminEmail);
    }
  } catch (err) {
    console.error("Verification error:", err.message);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

verifyAdmin();