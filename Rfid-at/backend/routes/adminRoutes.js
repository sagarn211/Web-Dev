const express = require("express");
const User = require("../models/User");
const Lecture = require("../models/Lecture");
const Attendance = require("../models/Attendance");
const Card = require("../models/Card");
const auth = require("../middleware/auth");
const { Parser } = require("json2csv");

const router = express.Router();

// nested sub-routers (cards, lectures) are mounted separately in server or here
// get branches -> sections tree
router.get("/branches", auth("admin"), async (req,res) => {
  try {
    const data = await User.aggregate([
      { $match: { role: "student" } },
      { $group: { _id: { branch: "$branch", section: "$section" }, count: { $sum: 1 } } },
      { $project: { branch: "$_id.branch", section: "$_id.section", count: 1, _id: 0 } },
      { $sort: { branch: 1, section: 1 } }
    ]);
    const tree = {};
    data.forEach(d => {
      if (!tree[d.branch]) tree[d.branch] = {};
      tree[d.branch][d.section] = d.count;
    });
    res.json({ success: true, tree });
  } catch (err) { console.error(err); res.status(500).json({ error: "Server error" }); }
});

// get students of a section
router.get("/section/:branch/:section/students", auth("admin"), async (req,res) => {
  try {
    const { branch, section } = req.params;
    const students = await User.find({ role: "student", branch, section }).select("-password").sort({ rollNo: 1 });
    res.json({ success: true, students });
  } catch (err) { console.error(err); res.status(500).json({ error: "Server error" }); }
});

// helper: get a single student details by userId (used by admin UI)
router.get('/section-student-details', auth('admin'), async (req,res) => {
  try {
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ error: 'userId required' });
    const user = await User.findById(userId).select('-password');
    if (!user) return res.status(404).json({ error: 'not found' });
    return res.json({ success: true, student: user });
  } catch (err) {
    console.error(err); return res.status(500).json({ error: 'Server error' });
  }
});

// get student details
router.get("/user/:id", auth("admin"), async (req,res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ success: true, user });
  } catch (err) { console.error(err); res.status(500).json({ error: "Server error" }); }
});

// list users (optionally filter by role)
router.get('/users', auth('admin'), async (req, res) => {
  try {
    const role = req.query.role; // teacher | student | admin
    const branch = req.query.branch;
    const section = req.query.section;
    const q = {};
    if (role && role !== 'all') q.role = role;
    if (branch) q.branch = branch;
    if (section) q.section = section;
    const users = await User.find(q).select('-password -__v').sort({ role: 1, name: 1 }).lean();
    return res.json({ success: true, users });
  } catch (err) {
    console.error(err); return res.status(500).json({ error: 'Server error' });
  }
});

// assign rfid (already implemented in cards but convenient here too)
router.post("/assign-rfid", auth("admin"), async (req,res) => {
  try {
    const { userId, rfidTag, email, studentId } = req.body;
    if (!rfidTag) return res.status(400).json({ error: "rfidTag required" });

    const taken = await User.findOne({ rfidTag });
    if (taken) return res.status(400).json({ error: "rfidTag already assigned" });

    // allow lookup by userId, email or studentId (convenience for admin UI)
    let user = null;
    if (userId) user = await User.findById(userId);
    else if (email) user = await User.findOne({ email });
    else if (studentId) user = await User.findOne({ studentId });
    else return res.status(400).json({ error: "userId or email or studentId required" });

    if (!user) return res.status(404).json({ error: "User not found" });

    user.rfidTag = rfidTag;
    await user.save();

    // prefer studentId when available for backward compat with Card.studentId
    const cardStudentId = user.studentId || user._id;
    await Card.findOneAndUpdate({ uid: rfidTag }, { $set: { studentId: cardStudentId, name: user.name, updatedAt: new Date() } }, { upsert: true });

    const io = req.app.get("io"); if (io) io.emit("rfid-assigned", { userId: user._id, rfidTag });

    res.json({ success: true, message: `Assigned ${rfidTag} to ${user.name}`, user });
  } catch (err) { console.error(err); res.status(500).json({ error: "Server error" }); }
});

// manual attendance
router.post("/attendance/manual", auth("admin"), async (req,res) => {
  try {
    const { userId, lectureId, present = true } = req.body;
    if (!userId || !lectureId) return res.status(400).json({ error: "userId and lectureId required" });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const lecture = await Lecture.findById(lectureId);
    if (!lecture) return res.status(404).json({ error: "Lecture not found" });

    const uid = user.rfidTag || user.studentId;

    let rec = await Attendance.findOne({ uid, lectureId });
    if (rec) {
      rec.present = present;
      rec.time = new Date();
      await rec.save();
    } else {
      rec = new Attendance({ uid, name: user.name, lectureId, subject: lecture.subject, present, deviceId: "admin-manual", time: new Date() });
      await rec.save();
    }

    const io = req.app.get("io"); if (io) io.emit("attendance-updated", rec);

    res.json({ success: true, record: rec });
  } catch (err) { console.error(err); res.status(500).json({ error: "Server error" }); }
});

// CSV export for subject, optional branch/section filter
router.get("/subject/:subject/export", auth("admin"), async (req,res) => {
  try {
    const subject = req.params.subject;
    const { branch, section } = req.query;

    const lectures = await Lecture.find({ subject }).select("_id date");
    const lectureIds = lectures.map(l => l._id);

    let match = { lectureId: { $in: lectureIds } };

    if (branch || section) {
      const q = { role: "student" };
      if (branch) q.branch = branch;
      if (section) q.section = section;
      const students = await User.find(q).select("rfidTag studentId name rollNo");
      const uids = students.map(s => s.rfidTag || s.studentId);
      match.uid = { $in: uids.length ? uids : ["__NONE__"] };
    }

    const records = await Attendance.find(match).populate("lectureId").lean();
    const rows = records.map(r => ({
      uid: r.uid,
      name: r.name,
      subject,
      lectureDate: r.lectureId ? r.lectureId.date.toISOString() : "",
      present: r.present ? "present" : "absent",
      time: r.time.toISOString()
    }));

    const parser = new Parser();
    const csv = parser.parse(rows);
    res.header('Content-Type', 'text/csv');
    res.attachment(`${subject}_attendance.csv`);
    res.send(csv);
  } catch (err) { console.error(err); res.status(500).json({ error: "Server error" }); }
});

// bulk update semester of branch
router.post("/bulk-update-branch", auth("admin"), async (req,res) => {
  try {
    const { branch, newSemester } = req.body;
    if (!branch || !newSemester) return res.status(400).json({ error: "branch and newSemester required" });

    const result = await User.updateMany({ role: "student", branch }, { $set: { semester: newSemester } });
    res.json({ success: true, modified: result.modifiedCount || result.nModified || 0 });
  } catch (err) { console.error(err); res.status(500).json({ error: "Server error" }); }
});

module.exports = router;
