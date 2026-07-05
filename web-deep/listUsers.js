const mongoose = require('mongoose');
const User = require('./models/User');
const MONGO_URI = 'mongodb://localhost:27017/beautyEcommerce';

mongoose.connect(MONGO_URI)
  .then(async () => {
    const users = await User.find();
    console.log(users);
    mongoose.disconnect();
  })
  .catch(console.error);