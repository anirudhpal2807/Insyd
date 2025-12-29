# 🚀 Quick Setup Guide

## Step 1: Environment Files

### Backend
Copy `backend/env.example.txt` to `backend/.env` and update the values:

```bash
# Windows PowerShell
Copy-Item backend\env.example.txt backend\.env

# Or manually create backend/.env with:
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/inventory_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
DEFAULT_ADMIN_EMAIL=admin@inventory.com
DEFAULT_ADMIN_PASSWORD=admin123
```

### Frontend
Copy `frontend/env.example.txt` to `frontend/.env.local`:

```bash
# Windows PowerShell
Copy-Item frontend\env.example.txt frontend\.env.local

# Or manually create frontend/.env.local with:
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Step 2: Install Dependencies

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

## Step 3: Start MongoDB

Make sure MongoDB is running on your system. If using MongoDB Atlas, update the `MONGODB_URI` in `backend/.env`.

## Step 4: Run the Application

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

## Step 5: Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Default Login Credentials
- Email: `admin@inventory.com`
- Password: `admin123`

## ✅ You're All Set!

The system will automatically create the default admin user on first backend startup.

