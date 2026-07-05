const mongoose = require('mongoose');
const User = require('./models/User');
const MONGO_URI = 'mongodb://localhost:27017/beautyEcommerce';

mongoose.connect(MONGO_URI)
  .then(async () => {
    const email = 'deepn0249@gmail.com'; // <-- Use your email here
    const user = await User.findOneAndUpdate(
      { email }, // Search by email
      { $set: { role: 'admin' } },
      { new: true }
    );
    if (user) {
      console.log('User updated:', user);
    } else {
      console.log('User not found');
    }
    mongoose.disconnect();
  })
  .catch(console.error);