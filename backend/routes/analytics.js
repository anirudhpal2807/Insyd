const express = require('express');
const Product = require('../models/Product');
const Sale = require('../models/Sale');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/analytics/dashboard
// @desc    Get dashboard statistics
// @access  Private
router.get('/dashboard', protect, async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalStock = await Product.aggregate([
      { $group: { _id: null, total: { $sum: '$quantity' } } },
    ]);
    const lowStockItems = await Product.countDocuments({
      $expr: { $lte: ['$quantity', '$threshold'] },
    });
    const outOfStockItems = await Product.countDocuments({ quantity: 0 });

    // Dead stock (no sale in last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const deadStockItems = await Product.countDocuments({
      $or: [
        { lastSoldAt: null },
        { lastSoldAt: { $lt: thirtyDaysAgo } },
      ],
    });

    res.json({
      success: true,
      data: {
        totalProducts,
        totalStock: totalStock[0]?.total || 0,
        lowStockItems,
        outOfStockItems,
        deadStockItems,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
});

// @route   GET /api/analytics/stock-levels
// @desc    Get stock levels for graph
// @access  Private
router.get('/stock-levels', protect, async (req, res) => {
  try {
    const products = await Product.find()
      .select('sku name quantity')
      .sort({ quantity: -1 })
      .limit(20); // Top 20 products by stock

    const data = products.map((p) => ({
      product: p.name,
      sku: p.sku,
      quantity: p.quantity,
    }));

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
});

// @route   GET /api/analytics/low-stock-trend
// @desc    Get low stock trend over time
// @access  Private
router.get('/low-stock-trend', protect, async (req, res) => {
  try {
    // Get sales data grouped by date
    const sales = await Sale.aggregate([
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
      { $limit: 30 }, // Last 30 days
    ]);

    // Get current low stock count
    const currentLowStock = await Product.countDocuments({
      $expr: { $lte: ['$quantity', '$threshold'] },
    });

    const data = sales.map((s) => ({
      date: s._id,
      lowStockCount: currentLowStock, // Simplified - in real app, track historical data
    }));

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
});

// @route   GET /api/analytics/sales-vs-inventory
// @desc    Get sales vs inventory comparison
// @access  Private
router.get('/sales-vs-inventory', protect, async (req, res) => {
  try {
    // Get top products by sales
    const topSales = await Sale.aggregate([
      {
        $group: {
          _id: '$product',
          totalSold: { $sum: '$quantity' },
          totalRevenue: { $sum: '$totalAmount' },
        },
      },
      { $sort: { totalSold: -1 } },
      { $limit: 10 },
    ]);

    // Get product details
    const productIds = topSales.map((s) => s._id);
    const products = await Product.find({ _id: { $in: productIds } });

    const data = products.map((product) => {
      const saleData = topSales.find(
        (s) => s._id.toString() === product._id.toString()
      );
      return {
        product: product.name,
        sku: product.sku,
        availableStock: product.quantity,
        soldQuantity: saleData?.totalSold || 0,
        revenue: saleData?.totalRevenue || 0,
      };
    });

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
});

// @route   GET /api/analytics/category-wise
// @desc    Get category-wise statistics
// @access  Private
router.get('/category-wise', protect, async (req, res) => {
  try {
    const categoryStats = await Product.aggregate([
      {
        $group: {
          _id: '$category',
          totalProducts: { $sum: 1 },
          totalStock: { $sum: '$quantity' },
          totalValue: { $sum: { $multiply: ['$quantity', '$price'] } },
        },
      },
      { $sort: { totalStock: -1 } },
    ]);

    res.json({
      success: true,
      data: categoryStats,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
});

module.exports = router;

