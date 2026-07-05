// backend/routes/lectures.js
const express = require("express");
const Lecture = require("../models/Lecture");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth("admin"), async (req, res) => {
  try {
    const { subject, date, meta } = req.body;
    if (!subject) return res.status(400).json({ error: "subject required" });
    const lecture = new Lecture({ subject, date: date ? new Date(date) : Date.now(), meta: meta || {} });
    await lecture.save();
    res.json({ success: true, lecture });
  } catch (err) {
    console.error(err); res.status(500).json({ error: "Server error" });
  }
});

router.get("/", auth("admin"), async (req, res) => {
  try {
    const lectures = await Lecture.find().sort({ date: -1 }).limit(200);
    res.json(lectures);
  } catch (err) {
    console.error(err); res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;