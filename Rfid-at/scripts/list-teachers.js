require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../backend/models/User');

const MONGO = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/rfid-attendance';

(async function(){
  try {
    await mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB at', MONGO);
    const teachers = await User.find({ role: 'teacher' }).select('-password -__v').lean();
    if (!teachers || teachers.length === 0) {
      console.log('No teacher users found.');
    } else {
      console.log(`Found ${teachers.length} teacher(s):`);
      teachers.forEach(t => console.log(JSON.stringify(t, null, 2)));
    }
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message || err);
    process.exit(1);
  }
})();
