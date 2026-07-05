const express = require('express');
const Product = require('../models/Product');
const Order = require('../models/Order');
const { ensureAdmin } = require('../middleware');
const router = express.Router();

router.get('/', ensureAdmin, async (req, res) => {
  const products = await Product.find();
  const orders = await Order.find().populate('user').populate('items.product');
  res.render('admin', { products, orders }); // <-- Make sure both are passed
});

router.post('/product', ensureAdmin, async (req, res) => {
  await Product.create(req.body);
  res.redirect('/admin');
});

router.post('/product/:id/delete', ensureAdmin, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect('/admin');
  
});router.get('/', ensureAdmin, async (req, res) => {
  const products = await Product.find();
  res.render('admin', { products });
});

router.get('/orders', ensureAdmin, async (req, res) => {
  const orders = await Order.find().populate('user').populate('items.product');
  res.render('admin-orders', { orders });
});

module.exports = router;