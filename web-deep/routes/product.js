const express = require('express');
const Product = require('../models/Product');
const router = express.Router();

router.get('/', async (req, res) => {
  const { q, cat } = req.query;
  const filter = {};
  if (q) filter.name = new RegExp(q, 'i');
  if (cat) filter.category = cat;
  const products = await Product.find(filter);
  res.render('index', { products });
});

router.get('/product/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.render('product', { product });
});

module.exports = router;