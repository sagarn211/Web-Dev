const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const Attendance = require("./models/Attendance");
const authRoutes = require("./routes/auth");
const auth = require("./middleware/auth");

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "../frontend")));

// MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/attendanceDB")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error(err));

// Routes
app.use("/api/auth", authRoutes);

// Attendance API (Arduino/ESP32 will send POST here)
app.post("/api/attendance", async (req, res) => {
  const { uid, name } = req.body;
  const record = new Attendance({ uid, name });
  await record.save();
  res.json({ success: true, message: "Attendance marked!" });
});

// Admin can see all
app.get("/api/admin/attendance", auth("admin"), async (req, res) => {
  const records = await Attendance.find().sort({ time: -1 });
  res.json(records);
});

// Student can see only their own
app.get("/api/student/attendance", auth("student"), async (req, res) => {
  const records = await Attendance.find({ uid: req.user.uid }).sort({ time: -1 });
  res.json(records);
});

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));