# Ma'am Saab — Complete Setup & Deployment Guide

A production-ready online product catalog for women's clothing, lingerie, and nightwear.  
**No e-commerce. No payments. Just a beautiful catalog customers can browse, then WhatsApp to inquire.**

---

## What's Inside

```
maamsaab/
├── backend/          ← Node.js + Express API
└── frontend/         ← React + Vite + Tailwind
```

---

## Step 1 — Accounts You Need (all free tiers work)

Before touching any code, create accounts on:

| Service | What it's for | URL |
|---|---|---|
| MongoDB Atlas | Database | https://www.mongodb.com/atlas |
| Cloudinary | Image storage | https://cloudinary.com |
| Render | Backend hosting | https://render.com |
| Netlify | Frontend hosting | https://netlify.com |
| GitHub | Code repository | https://github.com |

---

## Step 2 — MongoDB Atlas Setup

1. Sign in → **Create a new project** → name it `maamsaab`
2. Click **Build a Database** → choose **Free (M0)** tier
3. Choose a cloud region close to you (e.g. Mumbai)
4. Create a **username** and **password** (save these!)
5. In **Network Access** → Add IP Address → click **Allow Access from Anywhere** (0.0.0.0/0)
6. In **Database** → click **Connect** → **Drivers** → copy the connection string

Your connection string looks like:
```
mongodb+srv://yourusername:yourpassword@cluster0.xxxxx.mongodb.net/maamsaab?retryWrites=true&w=majority
```

---

## Step 3 — Cloudinary Setup

1. Sign in → go to your **Dashboard**
2. Note down your:
   - **Cloud name**
   - **API Key**
   - **API Secret**

---

## Step 4 — Push Code to GitHub

```bash
# In the maamsaab/ root folder:
git init
git add .
git commit -m "Initial commit"

# Create a new repo on GitHub, then:
git remote add origin https://github.com/yourusername/maamsaab.git
git push -u origin main
```

---

## Step 5 — Deploy Backend on Render

1. Go to https://render.com → **New** → **Web Service**
2. Connect your GitHub repo
3. Set these settings:
   - **Name:** `maamsaab-backend`
   - **Root Directory:** `backend`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
4. Under **Environment Variables**, add all of these:

| Key | Value |
|---|---|
| `PORT` | `5000` |
| `MONGODB_URI` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | Any long random string (e.g. `x8Kp2mNqRv9wLzAb7cY3`) |
| `CLOUDINARY_CLOUD_NAME` | From Cloudinary dashboard |
| `CLOUDINARY_API_KEY` | From Cloudinary dashboard |
| `CLOUDINARY_API_SECRET` | From Cloudinary dashboard |
| `FRONTEND_URL` | Leave blank for now, add after Netlify deploy |

5. Click **Create Web Service** and wait for it to deploy (2–3 mins)
6. Copy your backend URL — looks like: `https://maamsaab-backend.onrender.com`

---

## Step 6 — Deploy Frontend on Netlify

1. Go to https://netlify.com → **Add new site** → **Import from Git**
2. Connect your GitHub repo
3. Set these build settings:
   - **Base directory:** `frontend`
   - **Build command:** `npm run build`
   - **Publish directory:** `frontend/dist`
4. Under **Environment Variables**, add:

| Key | Value |
|---|---|
| `VITE_API_URL` | `https://maamsaab-backend.onrender.com/api` |

5. Click **Deploy site**
6. Copy your Netlify URL — looks like: `https://maamsaab.netlify.app`

---

## Step 7 — Connect Frontend ↔ Backend

1. Go back to **Render** → your backend service → **Environment**
2. Update `FRONTEND_URL` with your Netlify URL
3. Click **Save Changes** (Render redeploys automatically)

---

## Step 8 — Create Your Admin Account

This is a one-time step. Open your browser and go to:

```
https://maamsaab-backend.onrender.com/api/auth/setup
```

Make a POST request using any of these methods:

**Option A — Using a browser extension (like Thunder Client or Postman):**
```json
POST https://maamsaab-backend.onrender.com/api/auth/setup
Content-Type: application/json

{
  "username": "admin",
  "password": "YourSecurePassword123",
  "email": "your@email.com"
}
```

**Option B — Using curl (if you have a terminal):**
```bash
curl -X POST https://maamsaab-backend.onrender.com/api/auth/setup \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"YourSecurePassword123"}'
```

> **Note:** This endpoint only works ONCE. After one admin is created, it's permanently disabled.

---

## Step 9 — Set Up Default Data

Log in to your admin panel at: `https://maamsaab.netlify.app/admin`

Then do these once:
1. Go to **Settings** → click **Reset to Defaults** → update your WhatsApp number → **Save Settings**
2. Go to **Categories** → click **Load Defaults** (adds all 14 default categories instantly)

---

## Step 10 — Start Adding Products! 🎉

Your father can now:
- Go to `https://maamsaab.netlify.app/admin`
- Log in with the username & password from Step 8
- Click **Add Product**, fill details, upload photos → **Save**
- The product instantly appears on the website

---

## Running Locally (for developers)

### Backend
```bash
cd backend
cp .env.example .env
# Fill in your .env values
npm install
npm run dev
# Runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
cp .env.example .env
# Set VITE_API_URL=http://localhost:5000/api
npm install
npm run dev
# Runs on http://localhost:5173
```

---

## Environment Variables Reference

### Backend (`backend/.env`)
```env
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/maamsaab?retryWrites=true&w=majority
JWT_SECRET=change_this_to_a_long_random_string
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=https://your-app.netlify.app
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=https://your-backend.onrender.com/api
```

---

## API Reference

### Public Endpoints (no login needed)
| Method | URL | Description |
|---|---|---|
| GET | `/api/products` | List products (supports `?search=`, `?category=`, `?brand=`, `?size=`, `?featured=true`, `?newArrival=true`, `?page=`, `?limit=`) |
| GET | `/api/products/:slug` | Single product by slug |
| GET | `/api/categories` | All categories |
| GET | `/api/brands` | All brands |
| GET | `/api/settings` | Public settings (WhatsApp number, store info) |
| GET | `/api/health` | Health check |

### Admin Endpoints (Bearer token required)
| Method | URL | Description |
|---|---|---|
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current admin |
| POST | `/api/auth/change-password` | Change password |
| POST | `/api/auth/setup` | Create first admin (one-time only) |
| GET | `/api/products/admin/all` | All products including inactive |
| POST | `/api/products` | Create product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |
| POST | `/api/categories` | Create category |
| PUT | `/api/categories/:id` | Update category |
| DELETE | `/api/categories/:id` | Delete category |
| POST | `/api/categories/seed` | Seed default categories |
| POST | `/api/brands` | Create brand |
| PUT | `/api/brands/:id` | Update brand |
| DELETE | `/api/brands/:id` | Delete brand |
| PUT | `/api/settings` | Update settings |
| POST | `/api/settings/seed` | Seed default settings |
| POST | `/api/upload/images` | Upload images to Cloudinary |
| DELETE | `/api/upload/image/:publicId` | Delete image from Cloudinary |

---

## Troubleshooting

**"CORS error" in browser console**
→ Make sure `FRONTEND_URL` in Render matches your exact Netlify URL (no trailing slash)

**Images not uploading**
→ Double-check all 3 Cloudinary environment variables in Render

**Login not working**
→ Make sure you completed Step 8 (admin setup). The `/api/auth/setup` endpoint confirms with `"Admin already exists"` if it was already done.

**White screen on Netlify**
→ Make sure the `netlify.toml` file is in the `frontend/` folder. It handles React Router redirects.

**Render goes to sleep (free tier)**
→ On Render's free tier, the backend sleeps after 15 minutes of inactivity. The first request after sleep takes ~30 seconds. Upgrade to Render's Starter plan ($7/month) to keep it always on.

---

## Going Further

- **Custom domain:** In Netlify → Domain Settings → Add custom domain
- **Analytics:** Add Google Analytics by inserting the script in `frontend/index.html`
- **SEO:** Update `<meta>` tags in `index.html` with your store details
- **Multiple admins:** Extend the Admin model to support multiple users if needed

---

*Built with ❤️ for Ma'am Saab*
