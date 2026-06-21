const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const { protect } = require('../middleware/auth');

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username and password required' });
  }
  const admin = await Admin.findOne({ username });
  if (!admin || !(await admin.comparePassword(password))) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
  const token = signToken(admin._id);
  res.json({ success: true, token, admin: { id: admin._id, username: admin.username } });
});

// GET /api/auth/me
router.get('/me', protect, (req, res) => {
  res.json({ success: true, admin: req.admin });
});

// POST /api/auth/change-password
router.post('/change-password', protect, async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const admin = await Admin.findById(req.admin._id);
  if (!(await admin.comparePassword(currentPassword))) {
    return res.status(400).json({ success: false, message: 'Current password incorrect' });
  }
  admin.password = newPassword;
  await admin.save();
  res.json({ success: true, message: 'Password changed successfully' });
});

// POST /api/auth/setup (one-time admin setup - disabled after first admin created)
router.post('/setup', async (req, res) => {
  const count = await Admin.countDocuments();
  if (count > 0) {
    return res.status(403).json({ success: false, message: 'Admin already exists' });
  }
  const { username, password, email } = req.body;
  const admin = await Admin.create({ username, password, email });
  const token = signToken(admin._id);
  res.json({ success: true, token, admin: { id: admin._id, username: admin.username } });
});

module.exports = router;
