const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    sku: {
      type: String,
      required: [true, 'SKU is required'],
      unique: true,
      trim: true,
      uppercase: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Tiles', 'Marble', 'Cement', 'Lighting', 'Plywood', 'Other'],
      trim: true,
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [0, 'Quantity cannot be negative'],
      default: 0,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    lastSoldAt: {
      type: Date,
      default: null,
    },
    threshold: {
      type: Number,
      default: 10,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries (sku already indexed above)
productSchema.index({ category: 1 });
productSchema.index({ lastSoldAt: 1 });

module.exports = mongoose.model('Product', productSchema);

