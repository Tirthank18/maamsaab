const express = require('express');
const router = express.Router();
const Settings = require('../models/Settings');
const { protect } = require('../middleware/auth');

// GET /api/settings - public (for WhatsApp number etc)
router.get('/', async (req, res) => {
  const settings = await Settings.find();
  const obj = {};
  settings.forEach(s => { obj[s.key] = s.value; });
  res.json({ success: true, settings: obj });
});

// PUT /api/settings - admin
router.put('/', protect, async (req, res) => {
  const updates = req.body; // { key: value, ... }
  for (const [key, value] of Object.entries(updates)) {
    await Settings.findOneAndUpdate({ key }, { value }, { upsert: true });
  }
  res.json({ success: true, message: 'Settings updated' });
});

// Seed default settings
router.post('/seed', protect, async (req, res) => {
  const defaults = [
    { key: 'whatsapp_number', value: '918200900200' },
    { key: 'whatsapp_number_secondary', value: '919924160798' },
    { key: 'whatsapp_active_number', value: 'primary' },
    { key: 'store_name', value: "Ma'am Saab" },
    { key: 'tagline', value: 'Elegance for Every Woman' },
    { key: 'hero_title', value: 'Discover Your Style' },
    { key: 'hero_subtitle', value: 'Premium lingerie, nightwear & clothing — curated with love.' },
    { key: 'about_text', value: "Ma'am Saab is your trusted destination for premium women's clothing, lingerie, nightwear, and comfort essentials. We believe every woman deserves to feel beautiful and comfortable." }
  ];
  for (const s of defaults) {
    await Settings.findOneAndUpdate({ key: s.key }, { value: s.value }, { upsert: true });
  }
  res.json({ success: true, message: 'Default settings applied' });
});

module.exports = router;
