const express = require('express');
const router = express.Router();
const { upload, cloudinary } = require('../config/cloudinary');
const { protect } = require('../middleware/auth');

// POST /api/upload/images - upload multiple images
router.post('/images', protect, upload.array('images', 10), async (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ success: false, message: 'No files uploaded' });
  }
  const images = req.files.map(file => ({
    url: file.path,
    publicId: file.filename
  }));
  res.json({ success: true, images });
});

// DELETE /api/upload/image/:publicId - delete image from Cloudinary
router.delete('/image/:publicId', protect, async (req, res) => {
  try {
    await cloudinary.uploader.destroy(req.params.publicId);
    res.json({ success: true, message: 'Image deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Could not delete image' });
  }
});

module.exports = router;
