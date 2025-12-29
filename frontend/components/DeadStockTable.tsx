'use client';

import { useEffect, useState } from 'react';
import { productAPI } from '@/lib/api';

export default function DeadStockTable() {
  const [deadStockProducts, setDeadStockProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDeadStockProducts();
  }, []);

  const fetchDeadStockProducts = async () => {
    try {
      const response = await productAPI.getAll({ deadStock: 'true' });
      setDeadStockProducts(response.data.data.slice(0, 5)); // Top 5
    } catch (error) {
      console.error('Error fetching dead stock products:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          🧊 Dead Stock Detection
        </h2>
        <div className="animate-pulse">Loading...</div>
      </div>
    );
  }

  const getDaysSinceLastSale = (lastSoldAt: string | null) => {
    if (!lastSoldAt) return 'Never';
    const days = Math.floor(
      (new Date().getTime() - new Date(lastSoldAt).getTime()) /
        (1000 * 60 * 60 * 24)
    );
    return `${days} days`;
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        🧊 Dead Stock Detection
      </h2>
      <p className="text-sm text-gray-600 mb-4">
        Products with no sales in the last 30 days
      </p>

      {deadStockProducts.length === 0 ? (
        <p className="text-gray-500 text-center py-8">
          ✅ No dead stock! All products are moving well.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Product
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Stock
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Last Sale
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {deadStockProducts.map((product) => (
                <tr key={product._id}>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {product.name}
                      </p>
                      <p className="text-xs text-gray-500">{product.sku}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="text-sm text-gray-900">
                      {product.quantity}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="text-sm text-red-600">
                      {getDaysSinceLastSale(product.lastSoldAt)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

