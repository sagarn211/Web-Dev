const express = require("express");
const Session = require("../models/Session");
const User = require("../models/User");
const { broadcastUpdate } = require("../utils/websocket");
const router = express.Router();

// Start session by teacher scan
router.post("/scan", async(req,res)=>{
  const { teacherRfidTag, section, branch, subject } = req.body;
  const teacher = await User.findOne({ rfidTag:teacherRfidTag, role:"teacher" });
  if(!teacher) return res.status(404).json({ message:"Teacher not found" });
  // End previous active sessions for same section
  await Session.updateMany({ section, active:true }, { active:false, endTime:new Date() });
  const session = await Session.create({ teacherId:teacher._id, subject, section, branch, active:true });
  res.json({ message:"Session started", session });
});
module.exports = router;