# 🚀 Deployment Guide - Inventory Management System

## ⚠️ Error Explanation

**Error Message:**
```
Upgrade to enable more features
Free instances spin down after periods of inactivity. 
They do not support SSH access, scaling, one-off jobs, or persistent disks.
```

**यह Error क्यों आ रहा है:**
- आप **Free Tier** use कर रहे हैं (Render, Railway, या कोई cloud platform)
- Free tier में कुछ limitations होती हैं:
  - Inactivity के बाद server sleep हो जाता है
  - SSH access नहीं मिलता
  - Scaling नहीं हो सकता
  - Persistent storage limited है

## ✅ Solutions

### Option 1: Free Tier के साथ Deploy (Recommended for Testing)

#### A. **Render.com** (Free Tier Available)

**Backend Deployment:**
1. **Render Dashboard** में जाएं: https://render.com
2. **New +** → **Web Service** click करें
3. GitHub repository connect करें
4. Settings:
   ```
   Name: inventory-backend
   Environment: Node
   Build Command: npm install
   Start Command: npm start
   ```
5. **Environment Variables** add करें:
   ```
   PORT=10000
   NODE_ENV=production
   MONGODB_URI=your_mongodb_atlas_uri
   JWT_SECRET=your_secret_key
   JWT_EXPIRE=7d
   ```
6. **Free** plan select करें
7. Deploy करें

**Frontend Deployment (Vercel - Best for Next.js):**
1. **Vercel** में जाएं: https://vercel.com
2. **Import Project** → GitHub repo select करें
3. **Root Directory:** `frontend` set करें
4. **Environment Variables:**
   ```
   NEXT_PUBLIC_API_URL=https://your-backend-url.onrender.com/api
   ```
5. Deploy करें

**Note:** Render free tier में:
- ✅ 750 hours/month free
- ⚠️ Inactivity के बाद sleep हो सकता है (first request slow होगा)
- ✅ MongoDB Atlas free tier के साथ perfect

---

#### B. **Railway.app** (Free Tier - $5 Credit)

1. **Railway** में जाएं: https://railway.app
2. **New Project** → **Deploy from GitHub**
3. Backend और Frontend separately deploy करें
4. Environment variables add करें
5. **Free $5 credit** मिलता है (enough for testing)

---

#### C. **MongoDB Atlas** (Always Free)

MongoDB Atlas free tier:
- ✅ 512MB storage
- ✅ Shared cluster
- ✅ Perfect for development/testing
- ✅ No credit card required (initially)

---

### Option 2: Paid Tier (Production के लिए)

अगर production use करना है:

**Recommended Platforms:**
1. **Render** - $7/month (Starter plan)
2. **Railway** - Pay as you go
3. **DigitalOcean** - $5/month droplet
4. **AWS EC2** - Free tier available (1 year)
5. **Heroku** - $7/month (Eco dyno)

---

## 📋 Step-by-Step Deployment (Render + Vercel)

### Step 1: Backend Deployment (Render)

1. **GitHub Repository** तैयार करें:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/insyd.git
   git push -u origin main
   ```

2. **Render.com** में:
   - Sign up/login करें
   - **New +** → **Web Service**
   - GitHub repo connect करें
   - **Root Directory:** `backend` set करें
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`

3. **Environment Variables:**
   ```
   PORT=10000
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/inventory_db
   JWT_SECRET=your_very_secure_secret_key_here
   JWT_EXPIRE=7d
   DEFAULT_ADMIN_EMAIL=admin@inventory.com
   DEFAULT_ADMIN_PASSWORD=admin123
   ```

4. **Free** plan select करें और Deploy करें

5. Backend URL मिलेगा: `https://inventory-backend.onrender.com`

---

### Step 2: Frontend Deployment (Vercel)

1. **Vercel.com** में:
   - Sign up/login करें (GitHub से)
   - **Add New Project**
   - GitHub repo import करें

2. **Project Settings:**
   - **Root Directory:** `frontend` set करें
   - **Framework Preset:** Next.js (auto-detect)

3. **Environment Variables:**
   ```
   NEXT_PUBLIC_API_URL=https://inventory-backend.onrender.com/api
   ```

4. Deploy करें

5. Frontend URL मिलेगा: `https://your-project.vercel.app`

---

### Step 3: Update CORS (Backend)

Render backend में CORS update करें:

`backend/server.js` में:
```javascript
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://your-project.vercel.app'
  ],
  credentials: true
}));
```

---

## 🔧 Alternative: Single Platform Deployment

### Railway.app (Both Backend + Frontend)

1. **Railway** में 2 services create करें:
   - **Backend Service:** `backend` folder
   - **Frontend Service:** `frontend` folder

2. Environment variables add करें

3. Both deploy करें

---

## 🎯 Free Tier Limitations & Workarounds

### Issue 1: Server Sleeps After Inactivity

**Problem:** Free tier में inactivity के बाद server sleep हो जाता है

**Solutions:**
1. **Uptime Monitoring:** 
   - UptimeRobot (free) use करें
   - Every 5 minutes ping करेगा
   - Server awake रहेगा

2. **Keep-Alive Script:**
   ```javascript
   // Add to backend/server.js
   setInterval(() => {
     console.log('Keep-alive ping');
   }, 300000); // Every 5 minutes
   ```

---

### Issue 2: Slow First Request

**Problem:** Sleep के बाद first request slow होता है

**Solution:**
- UptimeRobot setup करें (above)
- या paid tier use करें

---

### Issue 3: Limited Resources

**Problem:** Free tier में limited CPU/RAM

**Solutions:**
- Code optimize करें
- Database queries optimize करें
- Caching implement करें

---

## 📝 Pre-Deployment Checklist

- [ ] MongoDB Atlas setup (free tier)
- [ ] Environment variables ready
- [ ] CORS configured
- [ ] GitHub repository ready
- [ ] `.env` files में sensitive data नहीं है
- [ ] `package.json` में correct scripts
- [ ] Production build tested locally

---

## 🚀 Quick Deploy Commands

### Backend (Render):
```bash
# Render automatically detects and deploys
# Just connect GitHub repo
```

### Frontend (Vercel):
```bash
cd frontend
vercel --prod
```

---

## 💡 Best Practices

1. **Environment Variables:**
   - Never commit `.env` files
   - Use platform's environment variable settings

2. **Database:**
   - Use MongoDB Atlas (free tier available)
   - Connection string secure रखें

3. **Security:**
   - Strong JWT_SECRET use करें
   - HTTPS always enable करें

4. **Monitoring:**
   - UptimeRobot for free tier
   - Error logging setup करें

---

## 🆓 Free Tier Summary

| Platform | Free Tier | Limitations |
|----------|-----------|-------------|
| **Render** | ✅ 750 hrs/month | Sleeps after inactivity |
| **Vercel** | ✅ Unlimited | Perfect for Next.js |
| **Railway** | ✅ $5 credit | Pay after credit |
| **MongoDB Atlas** | ✅ 512MB | Shared cluster |

---

## 🎯 Recommended Setup (Free)

1. **Backend:** Render (Free tier)
2. **Frontend:** Vercel (Free tier)
3. **Database:** MongoDB Atlas (Free tier)
4. **Monitoring:** UptimeRobot (Free)

**Total Cost: $0/month** ✅

---

## 📞 Need Help?

अगर deployment में कोई issue आए:
1. Check environment variables
2. Check CORS settings
3. Check MongoDB connection
4. Check build logs
5. Check server logs

---

**Happy Deploying! 🚀**

