const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  uid: String,
  name: String,
  time: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Attendance", attendanceSchema);