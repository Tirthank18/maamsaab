require('dotenv').config();
const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

console.log("Attempting image upload to Cloudinary...");
// Use a 1x1 transparent PNG data URI
const mockImage = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

cloudinary.uploader.upload(mockImage, { folder: 'maamsaab/products' })
  .then(res => {
    console.log("Upload successful!", res);
    process.exit(0);
  })
  .catch(err => {
    console.error("Upload failed:", err);
    process.exit(1);
  });
