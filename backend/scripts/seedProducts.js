const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');

dotenv.config();

// Sample products data
const products = [
  // CEMENT (7 products)
  { sku: 'CEM001', name: 'ACC Cement', category: 'Cement', quantity: 150, price: 380, threshold: 20 },
  { sku: 'CEM002', name: 'Ambuja Cement', category: 'Cement', quantity: 200, price: 375, threshold: 20 },
  { sku: 'CEM003', name: 'UltraTech Cement', category: 'Cement', quantity: 180, price: 390, threshold: 20 },
  { sku: 'CEM004', name: 'Shree Cement', category: 'Cement', quantity: 120, price: 370, threshold: 20 },
  { sku: 'CEM005', name: 'Dalmia Cement', category: 'Cement', quantity: 100, price: 385, threshold: 20 },
  { sku: 'CEM006', name: 'JK Cement', category: 'Cement', quantity: 140, price: 380, threshold: 20 },
  { sku: 'CEM007', name: 'Ramco Cement', category: 'Cement', quantity: 160, price: 375, threshold: 20 },

  // TILES (7 products)
  { sku: 'TIL001', name: 'Kajaria Ceramic Tiles', category: 'Tiles', quantity: 500, price: 45, threshold: 50 },
  { sku: 'TIL002', name: 'Somany Ceramics Tiles', category: 'Tiles', quantity: 450, price: 42, threshold: 50 },
  { sku: 'TIL003', name: 'Hindware Tiles', category: 'Tiles', quantity: 400, price: 48, threshold: 50 },
  { sku: 'TIL004', name: 'NITCO Vitrified Tiles', category: 'Tiles', quantity: 350, price: 55, threshold: 50 },
  { sku: 'TIL005', name: 'Orient Bell Tiles', category: 'Tiles', quantity: 380, price: 50, threshold: 50 },
  { sku: 'TIL006', name: 'Johnson Tiles', category: 'Tiles', quantity: 320, price: 52, threshold: 50 },
  { sku: 'TIL007', name: 'Cera Tiles', category: 'Tiles', quantity: 420, price: 46, threshold: 50 },

  // MARBLE (7 products)
  { sku: 'MAR001', name: 'Makrana White Marble', category: 'Marble', quantity: 80, price: 120, threshold: 10 },
  { sku: 'MAR002', name: 'Rajasthan Pink Marble', category: 'Marble', quantity: 60, price: 110, threshold: 10 },
  { sku: 'MAR003', name: 'Kishangarh Marble', category: 'Marble', quantity: 70, price: 125, threshold: 10 },
  { sku: 'MAR004', name: 'Udaipur Green Marble', category: 'Marble', quantity: 50, price: 130, threshold: 10 },
  { sku: 'MAR005', name: 'Italian Marble', category: 'Marble', quantity: 40, price: 200, threshold: 10 },
  { sku: 'MAR006', name: 'Kota Brown Marble', category: 'Marble', quantity: 65, price: 115, threshold: 10 },
  { sku: 'MAR007', name: 'Rainforest Marble', category: 'Marble', quantity: 45, price: 140, threshold: 10 },

  // LIGHTING (7 products)
  { sku: 'LIG001', name: 'Philips LED Bulb 9W', category: 'Lighting', quantity: 200, price: 150, threshold: 30 },
  { sku: 'LIG002', name: 'Havells LED Tube Light', category: 'Lighting', quantity: 150, price: 280, threshold: 30 },
  { sku: 'LIG003', name: 'Wipro LED Panel Light', category: 'Lighting', quantity: 120, price: 450, threshold: 30 },
  { sku: 'LIG004', name: 'Syska LED Bulb 12W', category: 'Lighting', quantity: 180, price: 140, threshold: 30 },
  { sku: 'LIG005', name: 'Bajaj LED Downlight', category: 'Lighting', quantity: 100, price: 350, threshold: 30 },
  { sku: 'LIG006', name: 'Crompton LED Strip Light', category: 'Lighting', quantity: 90, price: 320, threshold: 30 },
  { sku: 'LIG007', name: 'Eveready LED Bulb 15W', category: 'Lighting', quantity: 160, price: 160, threshold: 30 },

  // PLYWOOD (7 products)
  { sku: 'PLY001', name: 'Greenply Plywood 18mm', category: 'Plywood', quantity: 100, price: 85, threshold: 15 },
  { sku: 'PLY002', name: 'Century Plywood 12mm', category: 'Plywood', quantity: 120, price: 65, threshold: 15 },
  { sku: 'PLY003', name: 'Kitply Marine Plywood', category: 'Plywood', quantity: 80, price: 120, threshold: 15 },
  { sku: 'PLY004', name: 'Greenply BWR Plywood', category: 'Plywood', quantity: 90, price: 95, threshold: 15 },
  { sku: 'PLY005', name: 'Century Plywood 18mm', category: 'Plywood', quantity: 110, price: 88, threshold: 15 },
  { sku: 'PLY006', name: 'Sarda Plywood 12mm', category: 'Plywood', quantity: 100, price: 70, threshold: 15 },
  { sku: 'PLY007', name: 'Rushil Plywood 15mm', category: 'Plywood', quantity: 85, price: 75, threshold: 15 },
];

// Generate more products for each category
function generateMoreProducts() {
  const allProducts = [...products];
  
  // More Cement variants
  const cementBrands = ['Birla', 'India Cements', 'JSW', 'Mycem', 'Binani', 'Sanghi', 'Prism'];
  for (let i = 8; i <= 50; i++) {
    const brand = cementBrands[(i - 8) % cementBrands.length];
    allProducts.push({
      sku: `CEM${String(i).padStart(3, '0')}`,
      name: `${brand} Cement`,
      category: 'Cement',
      quantity: Math.floor(Math.random() * 200) + 50,
      price: Math.floor(Math.random() * 30) + 360,
      threshold: 20,
    });
  }

  // More Tiles variants
  const tileTypes = ['Ceramic', 'Vitrified', 'Porcelain', 'Mosaic', 'Glazed', 'Unglazed', 'Digital'];
  const tileSizes = ['300x300', '600x600', '800x800', '300x600', '400x400'];
  for (let i = 8; i <= 50; i++) {
    const type = tileTypes[(i - 8) % tileTypes.length];
    const size = tileSizes[(i - 8) % tileSizes.length];
    allProducts.push({
      sku: `TIL${String(i).padStart(3, '0')}`,
      name: `${type} Tiles ${size}mm`,
      category: 'Tiles',
      quantity: Math.floor(Math.random() * 500) + 100,
      price: Math.floor(Math.random() * 30) + 40,
      threshold: 50,
    });
  }

  // More Marble variants
  const marbleTypes = ['White', 'Pink', 'Green', 'Black', 'Brown', 'Beige', 'Grey'];
  for (let i = 8; i <= 50; i++) {
    const type = marbleTypes[(i - 8) % marbleTypes.length];
    allProducts.push({
      sku: `MAR${String(i).padStart(3, '0')}`,
      name: `${type} Marble Slab`,
      category: 'Marble',
      quantity: Math.floor(Math.random() * 100) + 20,
      price: Math.floor(Math.random() * 100) + 100,
      threshold: 10,
    });
  }

  // More Lighting variants
  const lightingTypes = ['LED Bulb', 'Tube Light', 'Panel Light', 'Downlight', 'Spot Light', 'Chandelier', 'Wall Light'];
  const wattages = [9, 12, 15, 18, 20, 24, 30];
  for (let i = 8; i <= 50; i++) {
    const type = lightingTypes[(i - 8) % lightingTypes.length];
    const watt = wattages[(i - 8) % wattages.length];
    allProducts.push({
      sku: `LIG${String(i).padStart(3, '0')}`,
      name: `${type} ${watt}W`,
      category: 'Lighting',
      quantity: Math.floor(Math.random() * 200) + 50,
      price: Math.floor(Math.random() * 300) + 100,
      threshold: 30,
    });
  }

  // More Plywood variants
  const plywoodTypes = ['BWR', 'BWP', 'MR', 'Marine', 'Commercial', 'Premium', 'Standard'];
  const thicknesses = [6, 9, 12, 15, 18, 19, 25];
  for (let i = 8; i <= 50; i++) {
    const type = plywoodTypes[(i - 8) % plywoodTypes.length];
    const thick = thicknesses[(i - 8) % thicknesses.length];
    allProducts.push({
      sku: `PLY${String(i).padStart(3, '0')}`,
      name: `${type} Plywood ${thick}mm`,
      category: 'Plywood',
      quantity: Math.floor(Math.random() * 150) + 50,
      price: Math.floor(Math.random() * 60) + 50,
      threshold: 15,
    });
  }

  // OTHER category products (50 products)
  const otherProducts = [
    'Steel Rods', 'Iron Sheets', 'PVC Pipes', 'Copper Wires', 'Switch Boards',
    'Door Handles', 'Window Frames', 'Bathroom Fittings', 'Kitchen Sink', 'Faucets',
    'Paint Brushes', 'Paint Rollers', 'Wall Putty', 'Primer Paint', 'Emulsion Paint',
    'Sand Paper', 'Screws', 'Nails', 'Bolts', 'Washers',
    'Adhesive', 'Sealant', 'Grout', 'Mortar', 'Plaster',
    'Wire Mesh', 'Rebar', 'Concrete Mix', 'Gravel', 'Sand',
    'Bricks', 'Blocks', 'Tiles Adhesive', 'Waterproofing', 'Insulation',
    'Aluminum Sheets', 'Glass Panels', 'Mirrors', 'Shower Doors', 'Toilet Seats',
    'Bathroom Mirrors', 'Towel Racks', 'Soap Dispensers', 'Tissue Holders', 'Shower Heads',
    'Water Taps', 'Mixer Taps', 'Wall Tiles', 'Floor Tiles', 'Roofing Sheets'
  ];

  for (let i = 1; i <= 50; i++) {
    const productName = otherProducts[(i - 1) % otherProducts.length];
    allProducts.push({
      sku: `OTH${String(i).padStart(3, '0')}`,
      name: productName,
      category: 'Other',
      quantity: Math.floor(Math.random() * 300) + 50,
      price: Math.floor(Math.random() * 500) + 50,
      threshold: 20,
    });
  }

  return allProducts;
}

// Connect to MongoDB and seed
async function seedDatabase() {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/inventory_db';
    console.log('🔌 Connecting to MongoDB...');
    
    // For MongoDB Atlas, add retryWrites and w options
    const connectionOptions = {
      serverSelectionTimeoutMS: 10000,
      retryWrites: true,
      w: 'majority'
    };
    
    await mongoose.connect(mongoUri, connectionOptions);
    console.log('✅ Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Generate all products
    const allProducts = generateMoreProducts();
    console.log(`📦 Generated ${allProducts.length} products`);

    // Insert products in batches
    const batchSize = 50;
    for (let i = 0; i < allProducts.length; i += batchSize) {
      const batch = allProducts.slice(i, i + batchSize);
      await Product.insertMany(batch);
      console.log(`✅ Inserted batch ${Math.floor(i / batchSize) + 1} (${batch.length} products)`);
    }

    // Count by category
    const counts = await Product.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);

    console.log('\n📊 Products by Category:');
    counts.forEach(cat => {
      console.log(`   ${cat._id}: ${cat.count} products`);
    });

    const total = await Product.countDocuments();
    console.log(`\n🎉 Successfully seeded ${total} products!`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seed script
seedDatabase();

