const express = require("express");
const Attendance = require("../models/Attendance");
const Card = require("../models/Card");

const router = express.Router();

// Simple device auth map (in-memory). In production store in DB.
const devices = {
  "device-01": "key-abc-123"
};

// Middleware to verify device key (optional)
// Expect header x-device-key and body.deviceId
function verifyDevice(req,res,next) {
  const key = req.headers["x-device-key"];
  const deviceId = req.body.deviceId;
  if (!key || !deviceId) return res.status(401).json({ error: "Device credentials required" });
  if (!devices[deviceId] || devices[deviceId] !== key) return res.status(403).json({ error: "Invalid device credentials" });
  req.deviceId = deviceId;
  next();
}

// For simplicity we allow both protected device POST (with device key) or admin-driven posts.
// Device should POST { uid, name?, deviceId } with header x-device-key
router.post("/", verifyDevice, async (req,res) => {
  try {
    const { uid, name } = req.body;
    if (!uid) return res.status(400).json({ error: "uid required" });

    // dedupe: ignore if last record for uid is within 30 seconds
    const recent = await Attendance.findOne({ uid }).sort({ time: -1 });
    if (recent) {
      const seconds = (Date.now() - new Date(recent.time)) / 1000;
      if (seconds < 30) return res.json({ success: true, message: "Duplicate ignored" });
    }

    // Optionally, try to resolve name from Card DB
    let card = await Card.findOne({ uid });
    const finalName = (card && card.name) ? card.name : (name || "");

    const record = new Attendance({ uid, name: finalName, deviceId: req.deviceId });
    await record.save();

    // broadcast
    const io = req.app.get("io");
    if (io) io.emit("new-attendance", record);

    res.json({ success: true, record });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Admin endpoint: list attendance (protected by admin JWT in future - keeping simple here)
router.get("/", async (req,res) => {
  const records = await Attendance.find().sort({ time: -1 }).limit(1000);
  res.json(records);
});

module.exports = router;
