const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "CHANGE_THIS_SECRET";

// Register (admin only should use this in production)
router.post("/register", async (req,res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Email and password required" });
    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashed, role: role || "student" });
    await user.save();
    res.json({ success: true, userId: user._id });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Registration failed (maybe user exists)" });
  }
});

// Login
router.post("/login", async (req,res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ error: "User not found" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json({ error: "Invalid credentials" });

  const token = jwt.sign({ id: user._id, role: user.role, uid: user.uid || "" }, JWT_SECRET, { expiresIn: "1d" });
  res.json({ success: true, token, role: user.role, name: user.name });
});

module.exports = router;
