const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    qty: Number
  }],
  amount: Number,
  address: String, // This stores the address
  createdAt: { type: Date, default: Date.now },
  status: { type: String, default: 'paid' }
});

module.exports = mongoose.model('Order', orderSchema);