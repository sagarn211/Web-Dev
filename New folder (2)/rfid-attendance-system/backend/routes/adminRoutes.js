const express = require("express");
const User = require("../models/User");
const Attendance = require("../models/Attendance");
const Branch = require("../models/Branch");
const { broadcastUpdate } = require("../utils/websocket");
const router = express.Router();

// Get all branches
router.get("/branches", async (req,res)=>{
  const branches = await Branch.find();
  res.json(branches);
});

// Add / update branch
router.post("/branch", async (req,res)=>{
  const { name, sections } = req.body;
  const branch = await Branch.findOne({ name });
  if(branch){
    branch.sections = sections;
    await branch.save();
    return res.json({ message: "Branch updated" });
  }
  await Branch.create({ name, sections });
  res.json({ message: "Branch created" });
});

// Get students by branch & section
// Legacy route (path params)
router.get("/students/:branch/:section", async(req,res)=>{
  if (User && typeof User.find === 'function'){
    const students = await User.find({ role:"student", branch:req.params.branch, section:req.params.section });
    return res.json(students);
  }
  return res.json([]);
});

// New route: GET /students?branch=...&section=...
router.get('/students', async (req, res) => {
  const branch = req.query.branch;
  const section = req.query.section;
  if (!branch || !section) return res.status(400).json({ message: 'branch and section required' });
  if (User && typeof User.find === 'function'){
    const students = await User.find({ role: 'student', branch, section });
    return res.json(students);
  }
  // Return mock students
  const mock = [
    { _id: 's1', studentId: 'S1001', name: 'Alice Johnson', attendance: 92 },
    { _id: 's2', studentId: 'S1002', name: 'Bob Smith', attendance: 85 }
  ];
  res.json(mock);
});

// Assign RFID
router.post("/assign-rfid", async(req,res)=>{
  const { userId, rfidTag } = req.body;
  const user = await User.findById(userId);
  if(!user) return res.status(404).json({ message:"User not found" });
  user.rfidTag = rfidTag;
  await user.save();
  res.json({ message: `RFID ${rfidTag} assigned to ${user.name}` });
});

// Manual attendance mark
router.post("/attendance/manual", async(req,res)=>{
  // Accept both { studentId, subject, date, status } and legacy { studentId, present }
  const { studentId } = req.body;
  let status = req.body.status;
  if (typeof status === 'undefined' && typeof req.body.present === 'boolean'){
    status = req.body.present ? 'present' : 'absent';
  }
  const subject = req.body.subject || 'Unknown';
  const date = req.body.date || new Date().toISOString().slice(0,10);

  if (Attendance && typeof Attendance.findOne === 'function'){
    let record = await Attendance.findOne({ studentId, subject, date });
    if(record){ record.status = status; await record.save(); }
    else await Attendance.create({ studentId, subject, date, status, markedBy:"admin" });
    broadcastUpdate({ studentId });
    return res.json({ message:"Attendance updated", newPercentage: null });
  }

  // Mock response
  broadcastUpdate && typeof broadcastUpdate === 'function' && broadcastUpdate({ studentId });
  res.json({ message: 'Attendance updated (mock)', newPercentage: Math.floor(Math.random()*20) + 80 });
});

// Overall attendance %
router.get("/attendance/overall/:branch/:section", async(req,res)=>{
  const students = await User.find({ role:"student", branch:req.params.branch, section:req.params.section });
  const result = [];
  for(let s of students){
    let subjects = s.subjects || [];
    let stats = [];
    for(let sub of subjects){
      const total = await Attendance.countDocuments({ studentId:s._id, subject:sub });
      const attended = await Attendance.countDocuments({ studentId:s._id, subject:sub, status:"present" });
      const percentage = total>0 ? ((attended/total)*100).toFixed(2) : 0;
      stats.push({ subject:sub, totalLectures:total, attended, percentage });
    }
    result.push({ student:s.name, studentId:s.studentId, stats });
  }
  res.json(result);
});

// Bulk update semester & subjects
router.post("/reset-semester", async(req,res)=>{
  const { branch, sections, semester, subjects } = req.body;
  await User.updateMany({ role:"student", branch, section:{$in:sections} }, { semester, subjects });
  res.json({ message:"Semester & subjects updated" });
});

module.exports = router;