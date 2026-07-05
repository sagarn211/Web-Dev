const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const { setupWebSocket } = require("./utils/websocket");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Mount routes
const authRoutes = require('./routes/authRoutes');
const studentApi = require('./routes/studentRoutes');
const adminApi = require('./routes/adminRoutes');
const teacherApi = require('./routes/teacherRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/student', studentApi);
app.use('/api/admin', adminApi);
app.use('/api/teacher', teacherApi);

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Start server
const server = app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));

// Setup WebSocket
setupWebSocket(server);