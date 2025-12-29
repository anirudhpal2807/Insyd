# 🔧 Frontend Deployment Fix

## ❌ Error:
```
Error: Could not find a production build in the '.next' directory. 
Try building your app with 'next build' before starting the production server.
```

## ✅ Solution

### Option 1: Vercel Deployment (Recommended)

Vercel automatically detects Next.js, but sometimes settings need manual configuration:

#### Step 1: Vercel Project Settings

1. Go to your Vercel project dashboard
2. Click **Settings** → **General**
3. Verify these settings:

   **Root Directory:**
   ```
   frontend
   ```

   **Build & Development Settings:**
   - **Framework Preset:** `Next.js` (should auto-detect)
   - **Build Command:** `npm run build` (or leave empty - auto)
   - **Output Directory:** Leave **EMPTY** (Vercel auto-detects `.next`)
   - **Install Command:** `npm install` (or leave empty - auto)

#### Step 2: Environment Variables

Go to **Settings** → **Environment Variables**:
```
NEXT_PUBLIC_API_URL=https://your-backend-url.onrender.com/api
```

#### Step 3: Redeploy

1. Go to **Deployments** tab
2. Click **Redeploy** on latest deployment
3. Or push a new commit to trigger rebuild

---

### Option 2: Manual Build Check

अगर फिर भी issue आए, manually verify करें:

#### Local Build Test:

```bash
cd frontend
npm install
npm run build
```

यह `.next` folder create करेगा। Check करें:
```bash
ls -la .next
```

अगर `.next` folder exists है, तो issue Vercel settings में है।

---

### Option 3: Render Deployment (Alternative)

अगर Vercel में issue आ रहा है, Render use करें:

#### Render Settings:

1. **New +** → **Web Service**
2. Connect GitHub repo
3. Settings:
   ```
   Name: inventory-frontend
   Root Directory: frontend
   Environment: Node
   Build Command: npm install && npm run build
   Start Command: npm start
   ```

4. Environment Variables:
   ```
   NODE_ENV=production
   NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/api
   PORT=10000
   ```

5. **Free** plan select करें

**Note:** Render में Next.js के लिए `npm start` command use करें।

---

### Option 4: Fix Vercel Build Settings

अगर Vercel में auto-detect नहीं हो रहा:

1. **Settings** → **General**
2. **Override** settings manually:
   - **Build Command:** `cd frontend && npm run build`
   - **Output Directory:** `.next`
   - **Install Command:** `cd frontend && npm install`

3. Save और Redeploy करें

---

## 🔍 Common Issues & Fixes

### Issue 1: Build Command Not Running

**Fix:**
- Vercel में **Build Command** explicitly set करें:
  ```
  cd frontend && npm install && npm run build
  ```

### Issue 2: Output Directory Wrong

**Fix:**
- **Output Directory** को **EMPTY** छोड़ दें (Vercel auto-detects)
- या manually `.next` set करें

### Issue 3: Root Directory Not Set

**Fix:**
- **Root Directory:** `frontend` set करें
- यह important है क्योंकि repo root में `frontend` folder है

### Issue 4: Dependencies Not Installing

**Fix:**
- **Install Command:** `cd frontend && npm install` set करें

---

## ✅ Verification Steps

### 1. Check Build Logs

Vercel deployment में:
1. **Deployments** tab में जाएं
2. Latest deployment click करें
3. **Build Logs** check करें
4. देखें कि `npm run build` successfully run हुआ या नहीं

### 2. Check .next Folder

Build logs में देखें:
```
Creating an optimized production build...
Compiled successfully
```

अगर यह दिख रहा है, तो build successful है।

### 3. Check Output

Deployment logs में देखें:
```
Output: .next
```

---

## 🎯 Quick Fix Checklist

- [ ] Root Directory: `frontend` set है
- [ ] Build Command: `npm run build` (or auto)
- [ ] Output Directory: Empty (or `.next`)
- [ ] Environment Variables set हैं
- [ ] `package.json` में `build` script exists है
- [ ] All dependencies installed हैं
- [ ] TypeScript errors नहीं हैं

---

## 🚀 Recommended Vercel Settings

```
Project Name: inventory-frontend
Root Directory: frontend
Framework Preset: Next.js
Build Command: (leave empty - auto)
Output Directory: (leave empty - auto)
Install Command: (leave empty - auto)
Node Version: 18.x or 20.x
```

**Environment Variables:**
```
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/api
```

---

## 💡 Pro Tips

1. **First Time Deploy:**
   - Vercel को automatically detect करने दें
   - Manual override करने की जरूरत नहीं है

2. **If Auto-Detect Fails:**
   - Root Directory manually set करें
   - Build Command explicitly add करें

3. **Build Errors:**
   - Check build logs
   - Fix TypeScript errors
   - Ensure all dependencies in `package.json`

---

## 📞 Still Having Issues?

अगर फिर भी problem है:

1. **Delete and Recreate Project:**
   - Vercel में project delete करें
   - Fresh project create करें
   - Settings properly set करें

2. **Check Repository:**
   - Ensure `frontend` folder properly committed है
   - Check `.gitignore` - `.next` ignore नहीं होना चाहिए

3. **Manual Build:**
   ```bash
   cd frontend
   npm install
   npm run build
   ```
   अगर local build successful है, तो issue Vercel settings में है।

---

**यह fix करने के बाद deployment successful होगा! ✅**

