const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const { protect } = require('../middleware/auth');

// GET /api/categories - public
router.get('/', async (req, res) => {
  const categories = await Category.find({ isActive: true })
    .populate('parent', 'name slug')
    .sort({ order: 1, name: 1 });
  res.json({ success: true, categories });
});

// POST /api/categories - admin
router.post('/', protect, async (req, res) => {
  const category = await Category.create(req.body);
  res.status(201).json({ success: true, category });
});

// PUT /api/categories/:id - admin
router.put('/:id', protect, async (req, res) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!category) return res.status(404).json({ success: false, message: 'Category not found' });
  res.json({ success: true, category });
});

// DELETE /api/categories/:id - admin
router.delete('/:id', protect, async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Category deleted' });
});

// POST /api/categories/seed - admin (seeds default categories)
router.post('/seed', protect, async (req, res) => {
  const defaults = [
    // Lingerie
    { name: 'Bras', order: 1 }, { name: 'Panties', order: 2 },
    { name: 'Bra-Panty Sets', order: 3 }, { name: 'Shapewear', order: 4 },
    { name: 'Intimate Accessories', order: 5 }, { name: 'Innerwear Essentials', order: 6 },
    // Nightwear
    { name: 'Nighties', order: 7 }, { name: 'Night Suits', order: 8 },
    { name: 'Co-Ord Sets', order: 9 },
    // Clothing
    { name: 'Bottom Wear', order: 10 }, { name: 'T-Shirts', order: 11 },
    { name: 'Summer Collection', order: 12 },
    // Accessories
    { name: 'Fashion Accessories', order: 13 }, { name: 'Daily Comfort Essentials', order: 14 }
  ];
  for (const cat of defaults) {
    const exists = await Category.findOne({ name: cat.name });
    if (!exists) await Category.create(cat);
  }
  const categories = await Category.find().sort({ order: 1 });
  res.json({ success: true, message: 'Categories seeded', categories });
});

module.exports = router;
