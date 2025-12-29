'use client';

import { useEffect, useState } from 'react';
import { productAPI } from '@/lib/api';
import Link from 'next/link';

export default function LowStockAlerts() {
  const [lowStockProducts, setLowStockProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLowStockProducts();
  }, []);

  const fetchLowStockProducts = async () => {
    try {
      const response = await productAPI.getAll({ lowStock: 'true' });
      setLowStockProducts(response.data.data.slice(0, 5)); // Top 5
    } catch (error) {
      console.error('Error fetching low stock products:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          ⚠️ Low Stock Alerts
        </h2>
        <div className="animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-900">
          ⚠️ Low Stock Alerts
        </h2>
        <Link
          href="/products?lowStock=true"
          className="text-sm text-primary-600 hover:text-primary-700"
        >
          View All
        </Link>
      </div>

      {lowStockProducts.length === 0 ? (
        <p className="text-gray-500 text-center py-8">
          🎉 No low stock items! All products are well stocked.
        </p>
      ) : (
        <div className="space-y-3">
          {lowStockProducts.map((product) => (
            <div
              key={product._id}
              className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg"
            >
              <div className="flex-1">
                <p className="font-medium text-gray-900">{product.name}</p>
                <p className="text-sm text-gray-600">SKU: {product.sku}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-red-600">
                  {product.quantity}
                </p>
                <p className="text-xs text-gray-500">
                  Threshold: {product.threshold}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

