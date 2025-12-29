# 🚀 Render पर Frontend Deploy करना

## 📋 Step-by-Step Guide (Render.com)

### Step 1: GitHub Repository तैयार करें

```bash
# अगर अभी तक commit नहीं किया है
git add .
git commit -m "Ready for deployment"
git push origin main
```

---

### Step 2: Render Dashboard में जाएं

1. **Render.com** पर जाएं: https://render.com
2. **Sign up / Login** करें (GitHub से recommended)
3. Dashboard में **New +** button click करें

---

### Step 3: Web Service Create करें

1. **Web Service** select करें
2. **Connect GitHub** button click करें
3. अपना repository select करें
4. **Connect** करें

---

### Step 4: Service Configuration

#### Basic Settings:

```
Name: inventory-frontend
Region: Singapore (या nearest)
Branch: main (या आपकी default branch)
Root Directory: frontend
```

**Important:** Root Directory को `frontend` set करना **बहुत जरूरी** है!

---

#### Build & Start Commands:

```
Environment: Node
Build Command: npm install && npm run build
Start Command: npm start
```

**Note:** 
- Build Command: Dependencies install करेगा और production build बनाएगा
- Start Command: Next.js production server start करेगा

---

#### Plan Selection:

```
Plan: Free
```

Free tier में:
- ✅ 750 hours/month
- ⚠️ Inactivity के बाद sleep हो सकता है (UptimeRobot use करें)

---

### Step 5: Environment Variables Add करें

**Environment** section में add करें:

```
NODE_ENV = production
PORT = 10000
NEXT_PUBLIC_API_URL = https://your-backend.onrender.com/api
```

**Important Notes:**
- `NEXT_PUBLIC_API_URL` में अपना backend URL add करें
- अगर backend अभी deploy नहीं हुआ, तो पहले backend deploy करें
- Backend URL format: `https://inventory-backend.onrender.com/api`

---

### Step 6: Advanced Settings (Optional)

**Health Check Path:**
```
/health
```

या leave empty (Render automatically check करेगा)

---

### Step 7: Deploy करें

1. सभी settings verify करें
2. **Create Web Service** button click करें
3. Deployment start होगा (2-5 minutes लगेंगे)

---

### Step 8: Deployment Monitor करें

**Logs** tab में देखें:

```
✓ Installing dependencies
✓ Running build command
✓ Creating optimized production build
✓ Compiled successfully
✓ Starting production server
```

अगर यह सब दिख रहा है, तो deployment successful है! ✅

---

## 🔧 Configuration Details

### Build Command Breakdown:

```bash
npm install && npm run build
```

- `npm install` - सभी dependencies install करेगा
- `npm run build` - Next.js production build बनाएगा (`.next` folder create होगा)

### Start Command:

```bash
npm start
```

- Next.js production server start करेगा
- `.next` folder से build serve करेगा

---

## ⚙️ Environment Variables

### Required Variables:

| Variable | Value | Description |
|----------|-------|-------------|
| `NODE_ENV` | `production` | Production mode |
| `PORT` | `10000` | Server port (Render auto-assigns भी कर सकता है) |
| `NEXT_PUBLIC_API_URL` | `https://your-backend.onrender.com/api` | Backend API URL |

### Optional Variables:

```
NEXT_PUBLIC_APP_NAME=Inventory System
```

---

## 🐛 Common Issues & Fixes

### Issue 1: Build Fails - ".next directory not found"

**Error:**
```
Error: Could not find a production build in the '.next' directory
```

**Fix:**
1. **Build Command** verify करें:
   ```
   npm install && npm run build
   ```
2. **Root Directory** verify करें: `frontend`
3. Logs check करें - build successful हुआ या नहीं

---

### Issue 2: Port Already in Use

**Error:**
```
Port 10000 is already in use
```

**Fix:**
- `PORT` environment variable को remove करें
- Render automatically port assign करेगा
- या different port use करें: `PORT=3000`

---

### Issue 3: API Connection Error

**Error:**
```
Failed to fetch /api/...
```

**Fix:**
1. `NEXT_PUBLIC_API_URL` verify करें
2. Backend URL correct है या नहीं check करें
3. Backend CORS में frontend URL add करें

---

### Issue 4: Build Timeout

**Error:**
```
Build timeout
```

**Fix:**
- Free tier में build time limited है
- Dependencies कम करें
- या paid plan use करें

---

## ✅ Verification Steps

### 1. Check Deployment Status

Render dashboard में:
- **Status:** Live ✅
- **Last Deploy:** Successful ✅

### 2. Check Application URL

Render आपको URL देगा:
```
https://inventory-frontend.onrender.com
```

इस URL पर app open करें।

### 3. Test Application

1. Browser में URL open करें
2. Login page दिखना चाहिए
3. Login करें: `admin@inventory.com` / `admin123`
4. Dashboard load होना चाहिए

### 4. Check Logs

**Logs** tab में:
- No errors होने चाहिए
- "Server is running" message दिखना चाहिए

---

## 🔄 Update Deployment

अगर code changes करने हैं:

1. **GitHub** में changes push करें
2. Render **automatically** detect करेगा
3. **Auto-deploy** start होगा
4. या manually **Manual Deploy** button click करें

---

## 🎯 Render vs Vercel

| Feature | Render | Vercel |
|---------|--------|--------|
| **Next.js Support** | ✅ Manual config | ✅ Auto-detect |
| **Free Tier** | ✅ 750 hrs/month | ✅ Unlimited |
| **Build Time** | Limited | Unlimited |
| **Sleep After Inactivity** | ✅ Yes | ❌ No |
| **Configuration** | Manual | Auto |

**Render के लिए:**
- Root Directory manually set करना होगा
- Build/Start commands manually set करने होंगे
- Environment variables manually add करने होंगे

---

## 📝 Complete Render Configuration

### Service Settings:

```
Name: inventory-frontend
Environment: Node
Region: Singapore (nearest to India)
Branch: main
Root Directory: frontend
```

### Commands:

```
Build Command: npm install && npm run build
Start Command: npm start
```

### Environment Variables:

```
NODE_ENV=production
PORT=10000
NEXT_PUBLIC_API_URL=https://inventory-backend.onrender.com/api
```

### Plan:

```
Free (750 hours/month)
```

---

## 🚨 Important Notes

1. **Root Directory:** हमेशा `frontend` set करें
2. **Build Command:** `npm run build` जरूर include करें
3. **Start Command:** `npm start` use करें (not `npm run dev`)
4. **Environment Variables:** `NEXT_PUBLIC_*` variables frontend में accessible होती हैं
5. **Backend URL:** Backend पहले deploy होना चाहिए

---

## 🔗 Backend CORS Update

Backend deploy होने के बाद, CORS update करें:

`backend/server.js` में:
```javascript
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://inventory-frontend.onrender.com'
  ],
  credentials: true,
}));
```

---

## 💡 Pro Tips

1. **First Deploy:**
   - Backend पहले deploy करें
   - Backend URL copy करें
   - Frontend में `NEXT_PUBLIC_API_URL` set करें

2. **Keep Server Awake:**
   - UptimeRobot setup करें
   - URL: `https://inventory-frontend.onrender.com`
   - Interval: 5 minutes

3. **Monitor Logs:**
   - Regular logs check करें
   - Errors early catch करें

---

## 🎉 Success!

अगर सब कुछ सही है, तो:
- ✅ Frontend URL: `https://inventory-frontend.onrender.com`
- ✅ Backend URL: `https://inventory-backend.onrender.com`
- ✅ App fully functional होगा!

---

**Happy Deploying! 🚀**

