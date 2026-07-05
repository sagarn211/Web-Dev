const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema({
  year: Number,
  section: String,
  subject: String
});

const userSchema = new mongoose.Schema({
  studentId: { type: String, unique: true, sparse: true },
  rollNo: String,
  name: String,
  email: { type: String, unique: true, sparse: true },
  password: String,
  branch: String,
  section: String,
  semester: Number,
  role: { type: String, enum: ["student","teacher","admin"] },
  rfidTag: { type: String, unique: true, sparse: true },
  subjects: [String],
  assignments: [assignmentSchema]
});

module.exports = mongoose.model("User", userSchema);