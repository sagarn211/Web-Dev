const express = require("express");
const Lecture = require("../models/Lecture");
const Attendance = require("../models/Attendance");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/dashboard", auth("student"), async (req, res) => {
  try {
    const student = await User.findById(req.user.id);
    if (!student) return res.status(404).json({ error: "Student not found" });
    if (!student.rfidTag) return res.status(400).json({ error: "RFID not assigned yet" });

    const studentUid = student.rfidTag;
    const totalLectures = await Lecture.countDocuments();
    const totalPresent = await Attendance.countDocuments({ uid: studentUid, present: true });
    const overallPercentage = totalLectures === 0 ? 0 : (totalPresent / totalLectures) * 100;

    const subjectData = await Lecture.aggregate([
      { $group: { _id: "$subject", totalLectures: { $sum: 1 } } },
      {
        $lookup: {
          from: "attendances",
          let: { subjectName: "$_id" },
          pipeline: [
            { $match: { $expr: { $and: [{ $eq: ["$subject", "$$subjectName"] }, { $eq: ["$uid", studentUid] }, { $eq: ["$present", true] }] } } },
            { $count: "presentCount" }
          ],
          as: "attendance"
        }
      },
      {
        $project: {
          subject: "$_id",
          totalLectures: 1,
          totalPresent: { $ifNull: [{ $arrayElemAt: ["$attendance.presentCount", 0] }, 0] },
          percentage: {
            $cond: {
              if: { $eq: ["$totalLectures", 0] },
              then: 0,
              else: {
                $round: [{ $multiply: [{ $divide: [{ $ifNull: [{ $arrayElemAt: ["$attendance.presentCount", 0] }, 0] }, "$totalLectures"] }, 100] }, 2]
              }
            }
          }
        }
      },
      { $project: { _id: 0 } }
    ]);

    res.json({
      name: student.name,
      totalLectures,
      totalPresent,
      overallPercentage: Number(overallPercentage.toFixed(2)),
      subjects: subjectData
    });
  } catch (err) {
    console.error(err); res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
