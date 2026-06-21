require('dotenv').config();
const cloudinary = require('cloudinary').v2;

console.log("Configuring with:", {
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET ? "exists (length " + process.env.CLOUDINARY_API_SECRET.length + ")" : "missing"
});

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Try a basic api call
console.log("Pinging Cloudinary API...");
cloudinary.api.ping()
  .then(res => {
    console.log("Ping successful!", res);
    process.exit(0);
  })
  .catch(err => {
    console.error("Ping failed:", err);
    process.exit(1);
  });
