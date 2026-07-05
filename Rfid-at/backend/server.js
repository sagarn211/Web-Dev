require('dotenv').config();
const express = require("express");
const http = require("http");
const mongoose = require("mongoose");
const path = require("path");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server, { cors: { origin: "*" } });

// set io on app for routes to emit
app.set("io", io);

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "../frontend")));

const MONGO = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/rfid-attendance";
mongoose.connect(MONGO)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err.message));

// mount routes — we'll create these files next
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/admin", require("./routes/admin"));
app.use("/api/cards", require("./routes/cards"));
app.use("/api/lectures", require("./routes/lectures"));
app.use("/api/attendance", require("./routes/attendanceRoutes"));
app.use("/api/student", require("./routes/student_dashboard"));

// serve index
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "../frontend/index.html")));

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));

// socket events logging (optional)
io.on("connection", (socket) => {
  console.log("socket connected:", socket.id);
  socket.on("disconnect", () => console.log("socket disconnected:", socket.id));
});