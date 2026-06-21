const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');

// GET /api/products - public
router.get('/', async (req, res) => {
  const { category, brand, size, search, featured, newArrival, page = 1, limit = 20 } = req.query;
  const filter = { isActive: true };

  if (category) {
    if (mongoose.Types.ObjectId.isValid(category)) {
      filter.category = category;
    } else {
      const Category = require('../models/Category');
      const catDoc = await Category.findOne({ slug: category });
      if (catDoc) {
        filter.category = catDoc._id;
      } else {
        filter.category = new mongoose.Types.ObjectId();
      }
    }
  }

  if (brand) {
    if (mongoose.Types.ObjectId.isValid(brand)) {
      filter.brand = brand;
    } else {
      const Brand = require('../models/Brand');
      const brandDoc = await Brand.findOne({ slug: brand });
      if (brandDoc) {
        filter.brand = brandDoc._id;
      } else {
        filter.brand = new mongoose.Types.ObjectId();
      }
    }
  }

  if (size) filter.sizes = { $in: [size] };
  if (featured === 'true') filter.isFeatured = true;
  if (newArrival === 'true') filter.isNewArrival = true;
  if (search) filter.$or = [
    { name: { $regex: search, $options: 'i' } },
    { code: { $regex: search, $options: 'i' } },
    { description: { $regex: search, $options: 'i' } }
  ];

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const [products, total] = await Promise.all([
    Product.find(filter)
      .populate('category', 'name slug')
      .populate('brand', 'name logo')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit)),
    Product.countDocuments(filter)
  ]);

  res.json({ success: true, products, total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) });
});

// GET /api/products/:slug - public
router.get('/:slug', async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug, isActive: true })
    .populate('category', 'name slug')
    .populate('brand', 'name logo');
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
  res.json({ success: true, product });
});

// POST /api/products - admin
router.post('/', protect, async (req, res) => {
  if (req.body.brand === '') {
    req.body.brand = undefined;
  }
  const product = await Product.create(req.body);
  await product.populate(['category', 'brand']);
  res.status(201).json({ success: true, product });
});

// PUT /api/products/:id - admin
router.put('/:id', protect, async (req, res) => {
  if (req.body.brand === '') {
    req.body.brand = undefined;
  }
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    .populate('category', 'name slug')
    .populate('brand', 'name logo');
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
  res.json({ success: true, product });
});

// DELETE /api/products/:id - admin
router.delete('/:id', protect, async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
  res.json({ success: true, message: 'Product deleted' });
});

// GET /api/products/admin/all - admin (includes inactive)
router.get('/admin/all', protect, async (req, res) => {
  const { page = 1, limit = 20, search } = req.query;
  const filter = {};
  if (search) filter.$or = [
    { name: { $regex: search, $options: 'i' } },
    { code: { $regex: search, $options: 'i' } }
  ];
  const skip = (parseInt(page) - 1) * parseInt(limit);
  const [products, total] = await Promise.all([
    Product.find(filter)
      .populate('category', 'name')
      .populate('brand', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit)),
    Product.countDocuments(filter)
  ]);
  res.json({ success: true, products, total });
});

module.exports = router;
