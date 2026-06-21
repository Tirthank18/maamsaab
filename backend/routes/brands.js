const express = require('express');
const router = express.Router();
const Brand = require('../models/Brand');
const { protect } = require('../middleware/auth');

router.get('/', async (req, res) => {
  const brands = await Brand.find({ isActive: true }).sort({ name: 1 });
  res.json({ success: true, brands });
});

router.post('/', protect, async (req, res) => {
  const brand = await Brand.create(req.body);
  res.status(201).json({ success: true, brand });
});

router.put('/:id', protect, async (req, res) => {
  const brand = await Brand.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!brand) return res.status(404).json({ success: false, message: 'Brand not found' });
  res.json({ success: true, brand });
});

router.delete('/:id', protect, async (req, res) => {
  await Brand.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Brand deleted' });
});

module.exports = router;
