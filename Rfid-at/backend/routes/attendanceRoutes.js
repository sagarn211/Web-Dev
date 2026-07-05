const express = require("express");
const Attendance = require("../models/Attendance");
const Lecture = require("../models/Lecture");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

// in-memory device keys (for demo)
const devices = { "device-01": "key-abc-123" };

function verifyDevice(req, res, next) {
  const key = req.headers["x-device-key"];
  const deviceId = req.body.deviceId;
  if (!deviceId && !req.headers["authorization"]) return res.status(401).json({ error: "Device credentials or admin token required" });

  if (deviceId) {
    if (!key) return res.status(401).json({ error: "Device key required" });
    if (!devices[deviceId] || devices[deviceId] !== key) return res.status(403).json({ error: "Invalid device credentials" });
    req.deviceId = deviceId;
  }
  next();
}

/**
 * POST /api/attendance/mark
 * - Device posts with x-device-key and body { uid, lectureId, present, deviceId, teacherId, currentSubject }
 * - Admin can call with JWT and body { userId, lectureId, present }
 */
router.post("/mark", verifyDevice, async (req, res) => {
  try {
    // if this request relies on admin JWT, ensure admin
    if (!req.deviceId && req.headers["authorization"]) {
      // call auth inline
      const mw = require("../middleware/auth")("admin");
      let proceeded = false;
      await new Promise((resolve) => mw(req, res, () => { proceeded = true; resolve(); }));
      if (!proceeded && !req.deviceId) return;
    }

    const { userId, uid, lectureId, present = true, name = "", currentSubject, teacherId } = req.body;

  let finalUid = uid;
  let studentName = name;
  let userRef = null;

    if (userId) {
      const user = await User.findById(userId);
      if (!user) return res.status(404).json({ error: "User not found" });
      finalUid = user.rfidTag || user.studentId;
      studentName = user.name;
      userRef = user._id;
    } else if (uid) {
      const found = await User.findOne({ $or: [{ rfidTag: uid }, { studentId: uid }] });
      if (found) userRef = found._id;
    }

    if (!finalUid || !lectureId) return res.status(400).json({ error: "uid and lectureId required" });

    const lecture = await Lecture.findById(lectureId);
    if (!lecture) return res.status(404).json({ error: "Lecture not found" });

    // pick subject: lecture.subject -> currentSubject -> teacher.subjects[0]
    let subjectToUse = lecture.subject || currentSubject || "";
    if (!subjectToUse && teacherId) {
      const teacher = await User.findById(teacherId);
      if (teacher && teacher.subjects && teacher.subjects.length) subjectToUse = teacher.subjects[0];
    }

    // upsert attendance record (one per uid/lecture)
    let existing = await Attendance.findOne({ uid: finalUid, lectureId });
    if (existing) {
      existing.present = present;
      existing.time = new Date();
      existing.deviceId = req.deviceId || req.body.deviceId || "admin";
      existing.name = studentName || existing.name;
      existing.subject = subjectToUse || existing.subject;
      existing.userId = userRef || existing.userId;
      await existing.save();
      const io = req.app.get("io"); if (io) io.emit("attendance-updated", existing);
      return res.json({ success: true, updated: true, record: existing });
    }

    const record = new Attendance({
      uid: finalUid,
      name: studentName,
      lectureId,
      subject: subjectToUse || lecture.subject,
      present,
      deviceId: req.deviceId || req.body.deviceId || "admin",
      time: new Date()
      ,
      userId: userRef
    });
    await record.save();

    const io = req.app.get("io"); if (io) io.emit("new-attendance", record);

    res.json({ success: true, record });

  } catch (err) {
    console.error(err); res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
