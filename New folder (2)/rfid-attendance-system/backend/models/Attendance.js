const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  subject: String,
  date: { type: Date, default: Date.now },
  status: { type: String, enum: ["present","absent"], default: "present" },
  markedBy: String
});

module.exports = mongoose.model("Attendance", attendanceSchema);