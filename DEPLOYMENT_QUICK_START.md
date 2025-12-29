# ⚡ Quick Deployment Guide

## 🎯 Fastest Way to Deploy (Free)

### Step 1: Backend (Render - 5 minutes)

1. Go to: https://render.com
2. Sign up with GitHub
3. Click **New +** → **Web Service**
4. Connect your GitHub repository
5. Settings:
   - **Name:** `inventory-backend`
   - **Root Directory:** `backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** `Free`

6. Add Environment Variables:
   ```
   PORT=10000
   NODE_ENV=production
   MONGODB_URI=your_mongodb_atlas_uri
   JWT_SECRET=your_secret_key_min_32_chars
   JWT_EXPIRE=7d
   FRONTEND_URL=https://your-frontend.vercel.app
   ```

7. Click **Create Web Service**
8. Wait for deployment (2-3 minutes)
9. Copy your backend URL: `https://inventory-backend.onrender.com`

---

### Step 2: Frontend (Render - 5 minutes)

1. Go to: https://render.com
2. Sign up with GitHub
3. Click **New +** → **Web Service**
4. Connect your GitHub repository
5. Settings:
   - **Name:** `inventory-frontend`
   - **Root Directory:** `frontend` ⚠️ **Important!**
   - **Environment:** `Node`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Plan:** `Free`

6. Add Environment Variables:
   ```
   NODE_ENV=production
   PORT=10000
   NEXT_PUBLIC_API_URL=https://inventory-backend.onrender.com/api
   ```

7. Click **Create Web Service**
8. Wait for deployment (3-5 minutes)
9. Your app is live! 🎉

**Note:** Detailed guide: `RENDER_FRONTEND_DEPLOY.md`

---

### Step 3: Update Backend CORS

1. Go back to Render dashboard
2. Edit your backend service
3. Update `FRONTEND_URL` environment variable:
   ```
   FRONTEND_URL=https://your-project.vercel.app
   ```
4. Redeploy (automatic)

---

## 🔧 Fix Free Tier Sleep Issue

### Option 1: UptimeRobot (Recommended)

1. Go to: https://uptimerobot.com
2. Sign up (free)
3. Click **Add New Monitor**
4. Settings:
   - **Monitor Type:** HTTP(s)
   - **Friendly Name:** Inventory Backend
   - **URL:** `https://inventory-backend.onrender.com/api/health`
   - **Monitoring Interval:** 5 minutes
5. Click **Create Monitor**

**Result:** Your backend will stay awake! ✅

---

### Option 2: Keep-Alive Script

Add to `backend/server.js`:
```javascript
// Keep server awake (for free tier)
setInterval(() => {
  console.log('Keep-alive: Server is running');
}, 300000); // Every 5 minutes
```

---

## ✅ Verification

1. **Backend Health Check:**
   ```
   https://inventory-backend.onrender.com/api/health
   ```
   Should return: `{"status":"OK","message":"Server is running"}`

2. **Frontend:**
   - Visit your Vercel URL
   - Login with: `admin@inventory.com` / `admin123`
   - Check if dashboard loads

---

## 🐛 Common Issues

### Issue: CORS Error
**Fix:** Update `FRONTEND_URL` in backend environment variables

### Issue: MongoDB Connection Error
**Fix:** Check MongoDB Atlas IP whitelist (allow all: `0.0.0.0/0`)

### Issue: Slow First Request
**Fix:** Setup UptimeRobot (keeps server awake)

### Issue: Build Fails
**Fix:** Check build logs, ensure all dependencies in `package.json`

---

## 📊 Free Tier Limits

| Service | Limit | Workaround |
|---------|-------|------------|
| Render | Sleeps after 15min inactivity | UptimeRobot |
| Vercel | Unlimited (Next.js) | None needed |
| MongoDB Atlas | 512MB storage | Enough for 1000s of products |

---

## 🎉 You're Done!

Your app is now live on:
- **Frontend:** `https://your-project.vercel.app`
- **Backend:** `https://inventory-backend.onrender.com`

**Total Time:** ~10 minutes
**Total Cost:** $0/month ✅

---

**Need help? Check `DEPLOYMENT_GUIDE.md` for detailed instructions.**

