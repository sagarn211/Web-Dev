require('dotenv').config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function createTestStudent() {
  try {
    const MONGO = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/rfid-attendance";
    await mongoose.connect(MONGO);
    console.log("Connected to MongoDB");

    // Create test student
    const studentPassword = "student123";
    const hashedPassword = await bcrypt.hash(studentPassword, 10);
    
    const student = new User({
      studentId: "STU001",
      name: "Test Student",
      email: "student@example.com",
      password: hashedPassword,
      role: "student"
    });

    await student.save();
    console.log("\nTest student created successfully:");
    console.log("Email:", student.email);
    console.log("Password:", studentPassword);  // Show password for testing
    console.log("StudentID:", student.studentId);
    console.log("Name:", student.name);
    console.log("Role:", student.role);

  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

createTestStudent();