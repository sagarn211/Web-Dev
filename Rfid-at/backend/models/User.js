const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  // common
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true }, // for teacher login & optional student login
  password: { type: String }, // hashed (teachers must have); students can optionally set password
  role: { type: String, enum: ["admin", "teacher", "student"], default: "student" },

  // student-specific
  studentId: { type: String, index: true, sparse: true }, // college id like STU2025-001
  semester: { type: String, default: "" },
  branch: { type: String, default: "" },
  section: { type: String, default: "" },
  rollNo: { type: String, default: "" },
  rfidTag: { type: String, unique: true, sparse: true, default: null },

  // teacher-specific
  department: { type: String, default: "" },
  subjects: { type: [String], default: [] }, // teacher teaches multiple subjects

  // meta
  createdAt: { type: Date, default: Date.now }
});

// indexes for common queries
userSchema.index({ branch: 1, section: 1 });
userSchema.index({ rfidTag: 1 });

module.exports = mongoose.model("User", userSchema);