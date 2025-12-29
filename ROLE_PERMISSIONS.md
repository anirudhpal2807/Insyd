# 🔐 Role-Based Permissions Guide

## 👑 ADMIN (Admin Role) - Full Access

### ✅ Products Management
- ✅ **View All Products** - सभी products देख सकते हैं
- ✅ **Create Products** - नए products add कर सकते हैं
- ✅ **Update Products** - Products की details edit कर सकते हैं
  - Name, Category, Quantity, Price, Threshold update कर सकते हैं
- ✅ **Delete Products** - Products delete कर सकते हैं
- ✅ **Update Stock** - Stock quantity manually update कर सकते हैं

### ✅ User Management
- ✅ **View All Users** - सभी users की list देख सकते हैं
- ✅ **Create Users** - नए users add कर सकते हैं (Admin या User role)
- ✅ **View User Details** - Users की complete information देख सकते हैं

### ✅ Sales Management
- ✅ **Record Sales** - Sales transactions record कर सकते हैं
- ✅ **View All Sales** - सभी sales history देख सकते हैं
- ✅ **View Sales Details** - किसी भी sale की details देख सकते हैं

### ✅ Analytics & Reports
- ✅ **View Dashboard** - Complete dashboard statistics
- ✅ **View All Charts** - सभी analytics charts देख सकते हैं
  - Stock Levels Chart
  - Sales vs Inventory Chart
  - Category-wise Statistics
- ✅ **View Low Stock Alerts** - Low stock items की alerts
- ✅ **View Dead Stock** - Dead stock detection table
- ✅ **View All Analytics** - Complete analytics access

### ✅ Frontend Pages Access
- ✅ Dashboard (`/dashboard`)
- ✅ Products (`/products`) - View only
- ✅ **Manage Products** (`/admin/products`) - **Admin Only Page**
- ✅ **Users** (`/admin/users`) - **Admin Only Page**
- ✅ Sales (`/sales`)

---

## 👤 USER (User Role) - Limited Access

### ✅ Products Management
- ✅ **View All Products** - सभी products देख सकते हैं
- ✅ **Search Products** - Products search कर सकते हैं
- ✅ **Filter Products** - Category, low stock, dead stock से filter कर सकते हैं
- ❌ **Cannot Create Products** - नए products add नहीं कर सकते
- ❌ **Cannot Update Products** - Products edit नहीं कर सकते
- ❌ **Cannot Delete Products** - Products delete नहीं कर सकते
- ❌ **Cannot Update Stock** - Stock manually update नहीं कर सकते

### ❌ User Management
- ❌ **Cannot View Users** - Users list नहीं देख सकते
- ❌ **Cannot Create Users** - नए users add नहीं कर सकते

### ✅ Sales Management
- ✅ **Record Sales** - Sales transactions record कर सकते हैं
- ✅ **View All Sales** - सभी sales history देख सकते हैं
- ✅ **View Sales Details** - Sales की details देख सकते हैं
- ✅ **Auto Stock Reduction** - Sale record करने पर stock automatically कम होता है

### ✅ Analytics & Reports (Limited)
- ✅ **View Dashboard** - Dashboard statistics देख सकते हैं
- ✅ **View Charts** - Analytics charts देख सकते हैं
  - Stock Levels Chart
  - Sales vs Inventory Chart
- ✅ **View Low Stock Alerts** - Low stock alerts देख सकते हैं
- ❌ **Cannot View Dead Stock** - Dead stock table नहीं देख सकते (Admin only)

### ✅ Frontend Pages Access
- ✅ Dashboard (`/dashboard`)
- ✅ Products (`/products`) - View only
- ❌ **Manage Products** (`/admin/products`) - **Access Denied** (redirects to dashboard)
- ❌ **Users** (`/admin/users`) - **Access Denied** (redirects to dashboard)
- ✅ Sales (`/sales`)

---

## 📊 Comparison Table

| Feature | Admin 👑 | User 👤 |
|---------|---------|---------|
| **View Products** | ✅ | ✅ |
| **Create Products** | ✅ | ❌ |
| **Update Products** | ✅ | ❌ |
| **Delete Products** | ✅ | ❌ |
| **Update Stock** | ✅ | ❌ |
| **View Users** | ✅ | ❌ |
| **Create Users** | ✅ | ❌ |
| **Record Sales** | ✅ | ✅ |
| **View Sales** | ✅ | ✅ |
| **View Dashboard** | ✅ | ✅ |
| **View Charts** | ✅ | ✅ |
| **View Low Stock Alerts** | ✅ | ✅ |
| **View Dead Stock** | ✅ | ❌ |
| **Access Admin Pages** | ✅ | ❌ |

---

## 🔒 Security Features

### Backend Protection
- **JWT Authentication** - सभी routes protected हैं
- **Role-based Middleware** - `adminOnly` middleware admin routes protect करता है
- **Route-level Checks** - हर route में role check होता है

### Frontend Protection
- **Route Guards** - Admin pages पर user access नहीं कर सकता
- **Conditional Rendering** - UI elements role के based पर show/hide होते हैं
- **Auto Redirect** - Unauthorized access पर dashboard पर redirect

---

## 🎯 Real-World Use Cases

### Admin Use Cases:
1. **Inventory Management** - Products add/edit/delete करना
2. **Stock Updates** - Manual stock adjustments
3. **User Management** - Team members add करना
4. **Business Decisions** - Dead stock देखकर decisions लेना
5. **Complete Analytics** - Full business insights

### User Use Cases:
1. **Sales Activities** - Daily sales record करना
2. **Stock Checking** - Current stock levels check करना
3. **Product Search** - Customers के लिए products search करना
4. **Sales History** - Past sales देखना
5. **Limited Analytics** - Sales-related insights

---

## 📝 API Endpoints by Role

### Admin Only Endpoints:
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `POST /api/auth/register` - Create user
- `GET /api/auth/users` - Get all users

### Both Admin & User:
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/sales` - Record sale
- `GET /api/sales` - Get all sales
- `GET /api/sales/:id` - Get single sale
- `GET /api/analytics/dashboard` - Dashboard stats
- `GET /api/analytics/stock-levels` - Stock chart data
- `GET /api/analytics/sales-vs-inventory` - Sales comparison
- `GET /api/auth/me` - Get current user

---

## 🚨 Important Notes

1. **Stock Updates**: 
   - Admin: Manual stock update कर सकता है
   - User: Sales record करने पर ही stock automatically कम होता है

2. **Dead Stock Detection**:
   - Admin: Dead stock table देख सकता है
   - User: Dead stock information नहीं देख सकता

3. **User Creation**:
   - Admin: किसी भी role का user create कर सकता है (Admin या User)
   - User: Users create नहीं कर सकता

4. **Product Modifications**:
   - Admin: Full CRUD operations
   - User: Read-only access

---

**यह role-based access control system business को secure और organized रखता है! 🔐**

