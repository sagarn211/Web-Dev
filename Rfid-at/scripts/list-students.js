require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../backend/models/User');

const MONGO = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/rfid-attendance';

(async function(){
  try {
    await mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB at', MONGO);
    const students = await User.find({ role: 'student' }).select('-password -__v').lean();
    if (!students || students.length === 0) {
      console.log('No student users found.');
    } else {
      console.log(`Found ${students.length} student(s):`);
      students.forEach(s => console.log(JSON.stringify(s, null, 2)));
    }
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message || err);
    process.exit(1);
  }
})();
