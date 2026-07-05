const express = require('express');
const Cart = require('../models/cart');
const Product = require('../models/Product');
const { ensureLoggedIn } = require('../middleware');
const router = express.Router();

router.get('/', ensureLoggedIn, async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
  if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });
  res.render('cart', { cart });
});

router.post('/add/:id', ensureLoggedIn, async (req, res) => {
  const { qty } = req.body;
  const productId = req.params.id;
  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });
  const item = cart.items.find(i => i.product.toString() === productId);
  if (item) item.qty += +qty;
  else cart.items.push({ product: productId, qty: +qty });
  await cart.save();
  res.redirect('/cart');
});

router.post('/remove/:id', ensureLoggedIn, async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  cart.items = cart.items.filter(i => i.product.toString() !== req.params.id);
  await cart.save();
  res.redirect('/cart');
});

router.post('/update', ensureLoggedIn, async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  Object.entries(req.body.qty).forEach(([productId, qty]) => {
    const item = cart.items.find(i => i.product.toString() === productId);
    if (item) item.qty = +qty;
  });
  await cart.save();
  res.redirect('/cart');
});

module.exports = router;