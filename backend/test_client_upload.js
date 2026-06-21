const MONGODB_URI = "mongodb://localhost:27017/maamsaab";
const mongoose = require('mongoose');

async function run() {
  await mongoose.connect(MONGODB_URI);
  
  // 1. Get the admin user from DB to login or bypass auth
  const Admin = require('./models/Admin');
  const admin = await Admin.findOne();
  if (!admin) {
    console.error("No admin user found! Please register first.");
    process.exit(1);
  }

  // 2. Generate a token for this admin
  const jwt = require('jsonwebtoken');
  const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET || 'development_secret_key_12345', { expiresIn: '1h' });

  // 3. Prepare mock image file upload
  const form = new FormData();
  // Create a 1x1 png blob
  const mockImageBase64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
  const buffer = Buffer.from(mockImageBase64, 'base64');
  const blob = new Blob([buffer], { type: 'image/png' });
  form.append('images', blob, 'test.png');

  console.log("Sending upload request to http://localhost:5000/api/upload/images...");
  
  try {
    const res = await fetch('http://localhost:5000/api/upload/images', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: form
    });
    
    console.log("Response Status:", res.status);
    const json = await res.json();
    console.log("Response Body:", json);
  } catch (err) {
    console.error("HTTP Request failed:", err);
  } finally {
    await mongoose.disconnect();
  }
}

run().catch(console.error);
