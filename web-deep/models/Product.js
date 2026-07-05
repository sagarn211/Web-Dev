const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  image: String,
  category: String
});
module.exports = mongoose.model('Product', schema);