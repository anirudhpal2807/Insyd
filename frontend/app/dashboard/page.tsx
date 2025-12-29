'use client';

import { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { analyticsAPI } from '@/lib/api';
import { getAuth } from '@/lib/auth';
import DashboardCards from '@/components/DashboardCards';
import StockLevelChart from '@/components/StockLevelChart';
import SalesVsInventoryChart from '@/components/SalesVsInventoryChart';
import LowStockAlerts from '@/components/LowStockAlerts';
import DeadStockTable from '@/components/DeadStockTable';

export default function DashboardPage() {
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { user } = getAuth();
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await analyticsAPI.getDashboard();
      setDashboardData(response.data.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-gray-600">
            Welcome back, {user?.name}! Here's your inventory overview.
          </p>
        </div>

        {/* Dashboard Cards */}
        <DashboardCards data={dashboardData} />

        {/* Alerts Section */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <LowStockAlerts />
          {isAdmin && <DeadStockTable />}
        </div>

        {/* Charts Section */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Stock Levels by Product
            </h2>
            <StockLevelChart />
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Sales vs Inventory
            </h2>
            <SalesVsInventoryChart />
          </div>
        </div>
      </div>
    </Layout>
  );
}

