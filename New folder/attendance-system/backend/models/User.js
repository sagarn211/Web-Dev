const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["admin","student"], default: "student" },
  uid: { type: String, default: "" } // optional: map to card UID or student id
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
