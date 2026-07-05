require('dotenv').config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const MONGO = process.env.MONGODB_URI;

async function seed() {
  await mongoose.connect(MONGO);
  const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
  const adminPass = process.env.ADMIN_PASSWORD || "adminpass123";
  const hashed = await bcrypt.hash(adminPass, 10);

  const existing = await User.findOne({ email: adminEmail });
  if (existing) {
    existing.password = hashed;
    existing.role = "admin";
    existing.studentId = existing.studentId || "ADMIN";
    await existing.save();
    console.log("Updated admin password");
  } else {
    const admin = new User({ name: "Administrator", email: adminEmail, password: hashed, role: "admin", studentId: "ADMIN" });
    await admin.save();
    console.log("Admin created:", adminEmail);
  }
  process.exit(0);
}
seed();
