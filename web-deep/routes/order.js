const express = require('express');
const Cart = require('../models/cart');
const Order = require('../models/Order');
const { ensureLoggedIn } = require('../middleware');
const router = express.Router();

// Show checkout form
router.get('/checkout', ensureLoggedIn, (req, res) => {
  res.render('checkout');
});

// Handle checkout and save address with order
router.post('/checkout', ensureLoggedIn, async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
  if (!cart || cart.items.length === 0) {
    return res.send('Your cart is empty.');
  }
  const amount = cart.items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const address = req.body.address; // Get address from form
  await Order.create({ user: req.user._id, items: cart.items, amount, address });
  await Cart.findOneAndDelete({ user: req.user._id });
  res.send('Order placed successfully!');
});

module.exports = router;
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      qty: Number
    }
  ],
  amount: Number,
  address: String, // <-- This is where you add the address field
  // ...other fields if needed
});
