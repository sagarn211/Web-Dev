const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/attendance_system')
  .then(async () => {
    const students = [
      { studentId: 'STU2025-001', name: 'Sagar Nayak', email: 'sagar@example.com', password: '123456', branch: 'CSE', section: 'A', semester: 2 },
      { studentId: 'STU2025-002', name: 'Riya Patel', email: 'riya@example.com', password: '123456', branch: 'CSE', section: 'A', semester: 2 },
      { studentId: 'STU2025-003', name: 'Aarav Mehta', email: 'aarav@example.com', password: '123456', branch: 'ECE', section: 'B', semester: 2 },
    ];

    const teachers = [
      { name: 'Mrs. Sharma', email: 'sharma@example.com', password: '123456', role: 'teacher', department: 'CSE', subjects: ['Math', 'Physics'] },
      { name: 'Mr. Verma', email: 'verma@example.com', password: '123456', role: 'teacher', department: 'ECE', subjects: ['Electronics'] },
    ];

    for (const s of students) {
      const hashed = await bcrypt.hash(s.password, 10);
      await User.create({ ...s, password: hashed, role: 'student' });
    }

    for (const t of teachers) {
      const hashed = await bcrypt.hash(t.password, 10);
      await User.create({ ...t, password: hashed });
    }

    console.log('✅ Sample students and teachers added');
    process.exit();
  })
  .catch(err => console.log(err));