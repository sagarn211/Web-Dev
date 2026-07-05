// backend/models/Lecture.js
const mongoose = require("mongoose");

const lectureSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  date: { type: Date, default: Date.now },
  meta: { type: Object, default: {} }
}, { timestamps: true });

module.exports = mongoose.model("Lecture", lectureSchema);