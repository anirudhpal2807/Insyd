# 🌱 Database Seeding Instructions

## Products Seeding Script

यह script आपके database में **200-300 products** automatically add करेगा।

### Categories और Products:

1. **Cement** - 50 products
   - ACC, Ambuja, UltraTech, Shree, Dalmia, JK, Ramco और और variants

2. **Tiles** - 50 products
   - Kajaria, Somany, Hindware, NITCO, Orient Bell, Johnson, Cera और variants

3. **Marble** - 50 products
   - Makrana White, Rajasthan Pink, Kishangarh, Udaipur Green, Italian, Kota Brown, Rainforest और variants

4. **Lighting** - 50 products
   - Philips, Havells, Wipro, Syska, Bajaj, Crompton, Eveready और variants

5. **Plywood** - 50 products
   - Greenply, Century, Kitply, Sarda, Rushil और variants

6. **Other** - 50 products
   - Steel Rods, PVC Pipes, Bathroom Fittings, Paint, Hardware items, etc.

**Total: ~300 products**

## 🚀 How to Run

### Step 1: Ensure Backend Environment is Set

Make sure `backend/.env` file exists with MongoDB connection:

```env
MONGODB_URI=mongodb://localhost:27017/inventory_db
```

### Step 2: Run the Seed Script

```powershell
cd backend
npm run seed
```

या directly:

```powershell
cd backend
node scripts/seedProducts.js
```

## ✅ Expected Output

```
✅ Connected to MongoDB
🗑️  Cleared existing products
📦 Generated 300 products
✅ Inserted batch 1 (50 products)
✅ Inserted batch 2 (50 products)
✅ Inserted batch 3 (50 products)
✅ Inserted batch 4 (50 products)
✅ Inserted batch 5 (50 products)
✅ Inserted batch 6 (50 products)

📊 Products by Category:
   Cement: 50 products
   Lighting: 50 products
   Marble: 50 products
   Other: 50 products
   Plywood: 50 products
   Tiles: 50 products

🎉 Successfully seeded 300 products!
```

## 🔄 Re-run Seed Script

अगर आप फिर से seed करना चाहते हैं:

```powershell
npm run seed
```

यह पहले existing products को clear करेगा और फिर नए add करेगा।

## 📝 Notes

- Script automatically clears existing products before seeding
- Products have realistic Indian brand names
- Random quantities और prices set किए गए हैं
- Each category has proper threshold values
- SKU format: `CAT001`, `CAT002`, etc.

## 🎯 Verify in Application

1. Start backend: `cd backend && npm run dev`
2. Start frontend: `cd frontend && npm run dev`
3. Login as admin
4. Go to Products page - आपको सभी products दिखेंगे!

---

**Happy Seeding! 🌱**

