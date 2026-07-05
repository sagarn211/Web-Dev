const express = require("express");
const Card = require("../models/Card");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

// Create or update card (admin)
router.post("/", auth("admin"), async (req,res) => {
  try {
    const { uid, studentId, name, meta } = req.body;
    if (!uid) return res.status(400).json({ error: "uid required" });

    // ensure UID not already assigned to a different student
    const existing = await Card.findOne({ uid });
    if (existing && existing.studentId && studentId && existing.studentId !== studentId) {
      return res.status(400).json({ error: "Card already assigned to another studentId" });
    }

    const update = { studentId: studentId||"", name: name||"", meta: meta||{}, updatedAt: new Date() };
    const card = await Card.findOneAndUpdate({ uid }, { $set: update, $inc: { version: 1 } }, { upsert: true, new: true });

    // sync to user if studentId provided
    if (studentId) {
      const user = await User.findOne({ studentId });
      if (user) {
        user.rfidTag = uid;
        await user.save();
      }
    }

    const io = req.app.get("io"); if (io) io.emit("card-updated", card);
    res.json({ success: true, card });
  } catch (err) {
    console.error(err); res.status(500).json({ error: "Server error" });
  }
});

router.get("/:uid", async (req,res) => {
  const card = await Card.findOne({ uid: req.params.uid });
  if (!card) return res.status(404).json({ error: "Not found" });
  res.json(card);
});

router.get("/", auth("admin"), async (req,res) => {
  const cards = await Card.find().sort({ updatedAt: -1 }).limit(1000);
  res.json(cards);
});

module.exports = router;