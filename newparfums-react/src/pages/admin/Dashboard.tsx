import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, ShoppingBag, Package, Users, TrendingUp, 
  DollarSign, ShoppingCart, AlertTriangle, ArrowUp, ArrowDown,
  BarChart3, PieChart, Activity
} from 'lucide-react';
import { useQuery } from 'react-query';
import { adminAPI } from '@/services/api';
import { useAppStore } from '@/store';
import { formatPrice } from '@/utils';
import { Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const AdminDashboard = () => {
  const { language, currency } = useAppStore();
  const isRTL = language === 'ar';

  const { data: dashboardData, isLoading } = useQuery('adminDashboard', adminAPI.getDashboard);

  const stats = dashboardData?.data?.stats || {};
  const recentOrders = dashboardData?.data?.recentOrders || [];
  const salesByMonth = dashboardData?.data?.salesByMonth || [];

  const t = {
    en: {
      dashboard: 'Dashboard',
      totalRevenue: 'Total Revenue',
      totalOrders: 'Total Orders',
      totalCustomers: 'Total Customers',
      totalProducts: 'Total Products',
      lowStock: 'Low Stock',
      recentOrders: 'Recent Orders',
      orderId: 'Order ID',
      customer: 'Customer',
      amount: 'Amount',
      status: 'Status',
      date: 'Date',
      revenueOverview: 'Revenue Overview',
      salesByCategory: 'Sales by Category',
      viewAll: 'View All',
    },
    ar: {
      dashboard: 'لوحة التحكم',
      totalRevenue: 'إجمالي الإيرادات',
      totalOrders: 'إجمالي الطلبات',
      totalCustomers: 'إجمالي العملاء',
      totalProducts: 'إجمالي المنتجات',
      lowStock: 'مخزون منخفض',
      recentOrders: 'أحدث الطلبات',
      orderId: 'رقم الطلب',
      customer: 'العميل',
      amount: 'المبلغ',
      status: 'الحالة',
      date: 'التاريخ',
      revenueOverview: 'نظرة عامة على الإيرادات',
      salesByCategory: 'المبيعات حسب الفئة',
      viewAll: 'عرض الكل',
    }
  }[language];

  const statCards = [
    { 
      title: t.totalRevenue, 
      value: stats.totalRevenue || 0, 
      icon: DollarSign, 
      color: 'from-green-500 to-emerald-600',
      trend: '+12.5%'
    },
    { 
      title: t.totalOrders, 
      value: stats.totalOrders || 0, 
      icon: ShoppingBag, 
      color: 'from-blue-500 to-indigo-600',
      trend: '+8.2%'
    },
    { 
      title: t.totalCustomers, 
      value: stats.totalCustomers || 0, 
      icon: Users, 
      color: 'from-purple-500 to-violet-600',
      trend: '+15.3%'
    },
    { 
      title: t.totalProducts, 
      value: stats.totalProducts || 0, 
      icon: Package, 
      color: 'from-orange-500 to-amber-600',
      trend: '+5.1%'
    },
  ];

  const revenueChartData = {
    labels: salesByMonth.map((s: any) => s._id),
    datasets: [
      {
        label: isRTL ? 'الإيرادات' : 'Revenue',
        data: salesByMonth.map((s: any) => s.revenue),
        borderColor: '#d4af37',
        backgroundColor: 'rgba(212, 175, 55, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const categoryChartData = {
    labels: ['Essential Oils', 'Custom Blends', 'Home Fragrances', 'Bulk Orders'],
    datasets: [
      {
        data: [45, 30, 15, 10],
        backgroundColor: ['#d4af37', '#1a2d4a', '#10b981', '#ef4444'],
        borderWidth: 0,
      },
    ],
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      completed: 'bg-green-100 text-green-800',
      processing: 'bg-blue-100 text-blue-800',
      pending: 'bg-yellow-100 text-yellow-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className={`min-h-screen bg-gray-50 ${isRTL ? 'font-arabic' : ''}`}>
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-primary border-r border-white/10 z-40">
        <div className="p-6">
          <Link to="/" className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-accent-light rounded-full flex items-center justify-center">
              <span className="text-primary font-bold text-sm">N</span>
            </div>
            <span className="text-white font-playfair font-bold">
              NEW <span className="text-accent">PARFUMS</span>
            </span>
          </Link>

          <nav className="space-y-2">
            {[
              { icon: LayoutDashboard, label: t.dashboard, path: '/admin', active: true },
              { icon: ShoppingBag, label: isRTL ? 'الطلبات' : 'Orders', path: '/admin/orders' },
              { icon: Package, label: isRTL ? 'المنتجات' : 'Products', path: '/admin/products' },
              { icon: Users, label: isRTL ? 'العملاء' : 'Customers', path: '/admin/customers' },
              { icon: TrendingUp, label: isRTL ? 'التحليلات' : 'Analytics', path: '/admin/analytics' },
            ].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  item.active 
                    ? 'bg-accent/20 text-accent border border-accent/30' 
                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8">
        <h1 className="font-playfair text-3xl font-bold text-primary mb-8">{t.dashboard}</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <span className="flex items-center gap-1 text-green-600 text-sm font-semibold">
                  <ArrowUp className="w-4 h-4" />
                  {stat.trend}
                </span>
              </div>
              <div className="font-playfair text-3xl font-bold text-primary mb-1">
                {stat.title === t.totalRevenue ? formatPrice(stat.value, currency) : stat.value}
              </div>
              <div className="text-gray-500 text-sm">{stat.title}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-playfair text-xl font-bold text-primary mb-4">{t.revenueOverview}</h3>
            <Line 
              data={revenueChartData} 
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
                  x: { grid: { display: false } },
                },
              }}
              height={300}
            />
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-playfair text-xl font-bold text-primary mb-4">{t.salesByCategory}</h3>
            <Doughnut 
              data={categoryChartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { position: 'bottom', labels: { padding: 20, font: { size: 12 } } },
                },
                cutout: '70%',
              }}
              height={250}
            />
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-playfair text-xl font-bold text-primary">{t.recentOrders}</h3>
            <Link to="/admin/orders" className="text-accent hover:text-accent-light font-semibold text-sm">
              {t.viewAll}
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-4 text-gray-500 text-sm font-semibold uppercase">{t.orderId}</th>
                  <th className="text-left py-3 px-4 text-gray-500 text-sm font-semibold uppercase">{t.customer}</th>
                  <th className="text-left py-3 px-4 text-gray-500 text-sm font-semibold uppercase">{t.amount}</th>
                  <th className="text-left py-3 px-4 text-gray-500 text-sm font-semibold uppercase">{t.status}</th>
                  <th className="text-left py-3 px-4 text-gray-500 text-sm font-semibold uppercase">{t.date}</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order: any, index: number) => (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-4 px-4 font-semibold text-primary">{order.orderNumber}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-accent to-accent-light rounded-full flex items-center justify-center text-primary font-bold text-xs">
                          {order.user?.firstName?.[0]}
                        </div>
                        <span className="text-gray-700">{order.user?.firstName} {order.user?.lastName}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-playfair font-bold text-accent">{formatPrice(order.total, currency)}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-gray-500 text-sm">{new Date(order.createdAt).toLocaleDateString()}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;