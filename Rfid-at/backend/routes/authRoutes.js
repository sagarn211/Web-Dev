const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "CHANGE_THIS_SECRET";

/**
 * POST /api/auth/register
 * Body for student:
 *  { role: "student", studentId, name, email, password(optional), semester, branch, section, rollNo }
 * Body for teacher:
 *  { role: "teacher", name, email, password, department, subjects: ["sub1","sub2"] }
 */
router.post("/register", async (req, res) => {
  try {
    const body = req.body;
    const role = body.role || "student";
    console.log(`[REGISTER] Role: ${role}, Email: ${body.email}, Name: ${body.name}`);
    
    if (!body.name) {
      console.log('[REGISTER] Error: Name required');
      return res.status(400).json({ error: "Name required" });
    }

    // email uniqueness enforced
    const existing = await User.findOne({ email: body.email });
    if (existing) {
      console.log('[REGISTER] Error: Email already registered:', body.email);
      return res.status(400).json({ error: "Email already registered" });
    }

    let hashed = null;
    if (body.password) hashed = await bcrypt.hash(body.password, 10);

    const userData = {
      name: body.name,
      email: body.email,
      password: hashed,
      role
    };

    if (role === "student") {
      if (!body.studentId) return res.status(400).json({ error: "studentId required" });
      userData.studentId = body.studentId;
      userData.semester = body.semester || "";
      userData.branch = body.branch || "";
      userData.section = body.section || "";
      userData.rollNo = body.rollNo || "";
      // rfidTag left null until admin assigns
    } else if (role === "teacher") {
      if (!body.password) return res.status(400).json({ error: "password required for teacher" });
      userData.department = body.department || "";
      userData.subjects = Array.isArray(body.subjects) ? body.subjects : (body.subjects ? [body.subjects] : []);
    }

    const created = new User(userData);
    await created.save();
    console.log(`[REGISTER] ✅ ${role} registered successfully:`, created._id);
    return res.json({ success: true, message: `${role} registered`, userId: created._id });
  } catch (err) {
    console.error("[REGISTER] ❌ Error:", err.message, err);
    return res.status(500).json({ error: "Server error: " + err.message });
  }
});

// POST /api/auth/login (same as before)
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(`[LOGIN] attempt for email: ${email}`);
    if (!email || !password) {
      console.log('[LOGIN] Error: Email and password required');
      return res.status(400).json({ error: "Email and password required" });
    }
    const user = await User.findOne({ email });
    if (!user || !user.password) return res.status(400).json({ error: "Invalid credentials or no password set" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, role: user.role, rfidTag: user.rfidTag || "" }, JWT_SECRET, { expiresIn: "1d" });
    console.log(`[LOGIN] success for email: ${email}, role: ${user.role}`);
    res.json({ success: true, token, role: user.role, name: user.name, userId: user._id });
  } catch (err) {
    console.error("login err", err);
    res.status(500).json({ error: "Server error" });
  }
});

// Optional: Admin can create teacher via admin UI — reuse /api/auth/register with role teacher
module.exports = router;