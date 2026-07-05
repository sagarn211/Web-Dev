// backend/models/Attendance.js
const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  uid: { type: String, required: true },     // card UID or studentId fallback
  name: { type: String, default: "" },
  lectureId: { type: mongoose.Schema.Types.ObjectId, ref: "Lecture" },
  subject: { type: String, default: "" },
  present: { type: Boolean, default: true },
  deviceId: { type: String, default: "" },
  time: { type: Date, default: Date.now },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null }
}, { timestamps: true });

module.exports = mongoose.model("Attendance", attendanceSchema);