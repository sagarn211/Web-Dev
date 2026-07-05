// backend/models/Card.js
const mongoose = require("mongoose");

const cardSchema = new mongoose.Schema({
  uid: { type: String, unique: true, required: true },
  studentId: { type: String, default: "" },
  name: { type: String, default: "" },
  meta: { type: Object, default: {} },
  version: { type: Number, default: 0 },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Card", cardSchema);