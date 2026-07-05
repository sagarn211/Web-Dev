const express = require("express");
const http = require("http");
const mongoose = require("mongoose");
const path = require("path");
const bodyParser = require("body-parser");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const cardsRoutes = require("./routes/cards");
const attendanceRoutes = require("./routes/attendance");
const authMiddleware = require("./middleware/auth");

// Models (ensure schemas loaded)
require("./models/User");
require("./models/Card");
require("./models/Attendance");

const app = express();
const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server, {
  cors: { origin: "*" } // adjust origin(s) in production
});

app.set("io", io);

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "../frontend")));

// Connect to MongoDB
const MONGO = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/attendanceDB";
mongoose.connect(MONGO)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("MongoDB error:", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/cards", cardsRoutes);
app.use("/api/attendance", attendanceRoutes);

// Protected example route (admin)
app.get("/api/admin/ping", authMiddleware("admin"), (req, res) => {
  res.json({ ok: true, user: req.user });
});

// Serve SPA index by default
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
