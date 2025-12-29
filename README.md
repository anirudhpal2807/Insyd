# 📦 Inventory Management System

A modern, full-stack inventory management system built for Indian material businesses (tiles, marble, cement, lighting, plywood, etc.). This system provides real-time stock visibility, role-based access control, actionable alerts, and visual insights.

## 🎯 Features

### Core Features
- ✅ **Real-time Stock Visibility** - Live dashboard with current inventory status
- ✅ **Role-Based Access Control** - Admin and User roles with different permissions
- ✅ **Product CRUD Operations** - Admin can add, update, and delete products
- ✅ **Sales Activity Tracking** - Users can record sales and automatically reduce stock
- ✅ **Low Stock Alerts** - Automatic alerts when products fall below threshold
- ✅ **Dead Stock Detection** - Identify products with no sales in last 30 days
- ✅ **Live Analytics & Graphs** - Visual insights with Chart.js
  - Stock levels per product (Bar chart)
  - Sales vs Inventory comparison
  - Category-wise statistics

### Admin Features
- 👑 Full product management (Create, Read, Update, Delete)
- 👑 Stock quantity updates
- 👑 View all analytics and graphs
- 👑 Manage users (create new users)
- 👑 Dead stock and low stock alerts

### User Features
- 👤 View products and stock levels
- 👤 Perform sales activities
- 👤 Reduce stock when orders are placed
- 👤 View limited analytics (sales-related)

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Modern, responsive styling
- **Chart.js** - Data visualization
- **Axios** - HTTP client
- **React Hot Toast** - Toast notifications

### Backend
- **Express.js** - Node.js web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd insyd
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/inventory_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
DEFAULT_ADMIN_EMAIL=admin@inventory.com
DEFAULT_ADMIN_PASSWORD=admin123
```

Start the backend server:

```bash
npm run dev
```

The server will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env.local` file in the `frontend` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

The application will run on `http://localhost:3000`

## 🔐 Default Credentials

After starting the backend, a default admin user is automatically created:

- **Email:** `admin@inventory.com`
- **Password:** `admin123`

**⚠️ Important:** Change the default password after first login in production!

## 📁 Project Structure

```
insyd/
├── backend/
│   ├── models/          # MongoDB models (User, Product, Sale)
│   ├── routes/          # API routes (auth, products, sales, analytics)
│   ├── middleware/      # Authentication middleware
│   ├── utils/           # Utility functions
│   ├── server.js        # Express server entry point
│   └── package.json
│
├── frontend/
│   ├── app/             # Next.js app directory
│   │   ├── dashboard/   # Dashboard page
│   │   ├── products/    # Products listing page
│   │   ├── admin/       # Admin pages
│   │   ├── sales/       # Sales page
│   │   └── login/       # Login page
│   ├── components/      # React components
│   ├── lib/             # API client and utilities
│   └── package.json
│
└── README.md
```

## 🎨 Features Overview

### Dashboard
- Overview cards showing total products, stock units, low stock items, and out-of-stock items
- Live graphs for stock levels and sales vs inventory
- Low stock alerts widget
- Dead stock detection table (Admin only)

### Product Management
- **Admin:** Full CRUD operations on products
- **User:** View-only access to products
- Filter by category, search by name/SKU
- Low stock and dead stock filters

### Sales Activity
- Record sales transactions
- Automatically reduce stock on sale
- Track sales history
- View sales by user and product

### Analytics
- Stock levels visualization
- Sales vs inventory comparison
- Category-wise statistics
- Low stock trends

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control (RBAC)
- Protected API routes
- Input validation

## 📊 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - Register new user (Admin only)
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Sales
- `POST /api/sales` - Create sale
- `GET /api/sales` - Get all sales
- `GET /api/sales/:id` - Get single sale

### Analytics
- `GET /api/analytics/dashboard` - Dashboard statistics
- `GET /api/analytics/stock-levels` - Stock levels data
- `GET /api/analytics/sales-vs-inventory` - Sales comparison
- `GET /api/analytics/category-wise` - Category statistics

## 🧪 Testing

### Manual Testing Steps

1. **Login as Admin**
   - Use default credentials
   - Should see all admin features

2. **Create Products**
   - Navigate to Admin > Manage Products
   - Add new products with different categories
   - Test low stock threshold

3. **Record Sales**
   - Login as User (or create one)
   - Navigate to Sales page
   - Record a sale and verify stock reduction

4. **View Analytics**
   - Check dashboard graphs
   - Verify low stock alerts
   - Check dead stock detection

## 📝 Assumptions

- Single warehouse only
- Single currency (INR)
- One admin user (can create more)
- Stock threshold fixed at 10 (configurable per product)
- No GST/invoicing (out of scope)
- MVP scale only (not enterprise ERP)

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or update `MONGODB_URI` in `.env`
- For MongoDB Atlas, use the connection string

### CORS Issues
- Backend CORS is configured for `localhost:3000`
- Update CORS settings if using different ports

### Port Already in Use
- Change `PORT` in backend `.env`
- Update `NEXT_PUBLIC_API_URL` in frontend `.env.local`

## 🚀 Production Deployment

### Backend
1. Set `NODE_ENV=production`
2. Use strong `JWT_SECRET`
3. Update MongoDB connection string
4. Use environment variables for all secrets

### Frontend
1. Build: `npm run build`
2. Start: `npm start`
3. Update API URL to production backend

## 📄 License

This project is created for assignment purposes.

## 👨‍💻 Developer Notes

- Built with modern best practices
- TypeScript for type safety
- Responsive design with Tailwind CSS
- Clean code architecture
- RESTful API design
- Error handling and validation

## 🎯 Future Enhancements

- [ ] Multi-warehouse support
- [ ] Advanced reporting
- [ ] Email notifications
- [ ] Mobile app
- [ ] Barcode scanning
- [ ] Purchase order management
- [ ] Supplier management

---

**Built with ❤️ for Indian Material Businesses**

