const express = require("express");
const Card = require("../models/Card");

const router = express.Router();

// Create or update card (admin action)
// body: { uid, studentId, name, meta }
router.post("/", async (req,res) => {
  try {
    const { uid, studentId, name, meta } = req.body;
    if (!uid) return res.status(400).json({ error: "uid required" });
    const update = { studentId: studentId||"", name: name||"", meta: meta||{}, updatedAt: new Date() };
    const card = await Card.findOneAndUpdate(
      { uid },
      { $set: update, $inc: { version: 1 } },
      { upsert: true, new: true }
    );
    // broadcast
    const io = req.app.get("io");
    if (io) io.emit("card-updated", card);
    res.json({ success: true, card });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Get card by uid
router.get("/:uid", async (req,res) => {
  const card = await Card.findOne({ uid: req.params.uid });
  if (!card) return res.status(404).json({ error: "Not found" });
  res.json(card);
});

// Bulk list
router.get("/", async (req,res) => {
  const cards = await Card.find().sort({ updatedAt: -1 }).limit(1000);
  res.json(cards);
});

module.exports = router;
