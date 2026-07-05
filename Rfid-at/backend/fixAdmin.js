require('dotenv').config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function fixAdmin() {
  try {
    const MONGO = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/rfid-attendance";
    console.log("Connecting to:", MONGO);
    
    await mongoose.connect(MONGO);
    console.log("Connected to MongoDB");

    // Clear any existing admin users first
    await User.deleteMany({ role: "admin" });
    console.log("Cleared existing admin users");

    const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
    const adminPass = process.env.ADMIN_PASSWORD || "adminpassword123";
    
    // Create new admin user
    const hashedPassword = await bcrypt.hash(adminPass, 10);
    const newAdmin = new User({
      studentId: "ADMIN",
      name: "Administrator",
      email: adminEmail,
      password: hashedPassword,
      role: "admin"
    });
    
    await newAdmin.save();
    console.log("Created new admin user");
    
    // Verify the admin user
    const savedAdmin = await User.findOne({ email: adminEmail });
    if (savedAdmin) {
      console.log("Admin verification:");
      console.log("Email:", savedAdmin.email);
      console.log("Role:", savedAdmin.role);
      console.log("StudentId:", savedAdmin.studentId);
      
      const passwordMatch = await bcrypt.compare(adminPass, savedAdmin.password);
      console.log("Password verification:", passwordMatch ? "SUCCESS" : "FAILED");
    } else {
      console.log("Failed to find admin user after save!");
    }
  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

fixAdmin();