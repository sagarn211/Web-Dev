const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const router = express.Router();

// Register Student
router.post("/register/student", async (req,res) => {
  try {
    const { studentId, name, email, password, branch, section, semester, rollNo } = req.body;
    const existing = await User.findOne({ email });
    if(existing) return res.status(400).json({ message: "Email already exists" });

    const hashed = await bcrypt.hash(password,10);
    await User.create({ studentId, name, email, password: hashed, branch, section, semester, rollNo, role: "student" });
    res.json({ message: "Student registered successfully" });
  } catch(err){ res.status(500).json({ message: "Error" }); }
});

// Register Teacher
router.post("/register/teacher", async (req,res) => {
  try {
    const { name,email,password,branch,subjects } = req.body;
    const existing = await User.findOne({ email });
    if(existing) return res.status(400).json({ message: "Email already exists" });
    const hashed = await bcrypt.hash(password,10);
    await User.create({ name,email,password:hashed,branch,subjects,role:"teacher" });
    res.json({ message: "Teacher registered successfully" });
  } catch(err){ res.status(500).json({ message: "Error" }); }
});

// Login
router.post("/login", async(req,res)=>{
  const { email,password } = req.body;
  const user = await User.findOne({ email });
  if(!user) return res.status(404).json({ message: "User not found" });
  const isMatch = await bcrypt.compare(password,user.password);
  if(!isMatch) return res.status(400).json({ message:"Invalid credentials" });

  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET,{ expiresIn:"1d" });
  res.json({ token, role: user.role, userId: user._id, name: user.name });
});

module.exports = router;