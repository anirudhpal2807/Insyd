'use client';

interface DashboardCardsProps {
  data: {
    totalProducts?: number;
    totalStock?: number;
    lowStockItems?: number;
    outOfStockItems?: number;
    deadStockItems?: number;
  } | null;
}

export default function DashboardCards({ data }: DashboardCardsProps) {
  const cards = [
    {
      title: 'Total Products',
      value: data?.totalProducts || 0,
      icon: '📦',
      color: 'bg-blue-500',
    },
    {
      title: 'Total Stock Units',
      value: data?.totalStock || 0,
      icon: '📊',
      color: 'bg-green-500',
    },
    {
      title: 'Low Stock Items',
      value: data?.lowStockItems || 0,
      icon: '⚠️',
      color: 'bg-yellow-500',
    },
    {
      title: 'Out of Stock',
      value: data?.outOfStockItems || 0,
      icon: '🔴',
      color: 'bg-red-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{card.title}</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {card.value.toLocaleString()}
              </p>
            </div>
            <div className={`${card.color} rounded-full p-4 text-3xl`}>
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

