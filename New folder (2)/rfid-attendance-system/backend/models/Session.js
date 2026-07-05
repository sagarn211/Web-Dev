const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema({
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  subject: String,
  section: String,
  branch: String,
  startTime: { type: Date, default: Date.now },
  endTime: Date,
  active: { type: Boolean, default: true }
});

module.exports = mongoose.model("Session", sessionSchema);