const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');

async function check() {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/attendance';
    await mongoose.connect(mongoUri);
    const user = await User.findOne({ email: 'student@example.com' }).lean();
    if (!user) {
      console.log('User not found');
    } else {
      // Hide the password hash length only
      console.log('User found:');
      console.log({ email: user.email, name: user.name, role: user.role, uid: user.uid, passwordHashLength: user.password ? user.password.length : 0 });
    }
  } catch (err) {
    console.error('Error checking user:', err.message);
  } finally {
    await mongoose.connection.close();
  }
}

check();