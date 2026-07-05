const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

async function createStudent() {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/attendance';
    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB successfully');

    // Check if student already exists
    const existingUser = await User.findOne({ email: 'student@example.com' });
    if (existingUser) {
      console.log('Student user already exists. Creating a new one with different email...');
      await User.deleteOne({ email: 'student@example.com' });
    }

    const hashedPassword = await bcrypt.hash('student123', 10);
    
    const student = new User({
      email: 'student@example.com',
      password: hashedPassword,
      role: 'student',
      name: 'Test Student'
    });

    await student.save();
    
    // Verify the student was created
    const verifyStudent = await User.findOne({ email: 'student@example.com' });
    if (verifyStudent) {
      console.log('\nStudent created successfully! ✅');
      console.log('-----------------------------');
      console.log('Email: student@example.com');
      console.log('Password: student123');
      console.log('Role:', verifyStudent.role);
      console.log('Name:', verifyStudent.name);
      console.log('-----------------------------');
      console.log('You can now login at: http://localhost:3000/login.html');
    } else {
      console.log('Error: Student was not found after creation!');
    }
    
    await mongoose.connection.close();
  } catch (error) {
    console.error('Error creating student:', error.message);
    if (error.code === 11000) {
      console.log('A user with this email already exists. Try with a different email.');
    }
  } finally {
    try {
      await mongoose.connection.close();
    } catch (err) {
      console.error('Error closing MongoDB connection:', err);
    }
  }
}

createStudent();