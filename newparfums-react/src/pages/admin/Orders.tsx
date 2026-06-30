import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Eye, Truck, CheckCircle, XCircle } from 'lucide-react';
import { useQuery } from 'react-query';
import { ordersAPI } from '@/services/api';
import { useAppStore } from '@/store';
import { formatPrice } from '@/utils';

const AdminOrders = () => {
  const { language, currency } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const isRTL = language === 'ar';

  const { data, isLoading } = useQuery('adminOrders', () => ordersAPI.getMyOrders());
  const orders = data?.data || [];

  const t = {
    en: {
      orders: 'Orders',
      search: 'Search orders...',
      all: 'All',
      pending: 'Pending',
      processing: 'Processing',
      shipped: 'Shipped',
      delivered: 'Delivered',
      cancelled: 'Cancelled',
      orderId: 'Order ID',
      customer: 'Customer',
      total: 'Total',
      status: 'Status',
      date: 'Date',
      actions: 'Actions',
      view: 'View',
      ship: 'Ship',
      complete: 'Complete',
      cancel: 'Cancel',
    },
    ar: {
      orders: 'الطلبات',
      search: 'ابحث عن طلبات...',
      all: 'الكل',
      pending: 'معلق',
      processing: 'قيد المعالجة',
      shipped: 'تم الشحن',
      delivered: 'تم التوصيل',
      cancelled: 'ملغي',
      orderId: 'رقم الطلب',
      customer: 'العميل',
      total: 'الإجمالي',
      status: 'الحالة',
      date: 'التاريخ',
      actions: 'الإجراءات',
      view: 'عرض',
      ship: 'شحن',
      complete: 'إكمال',
      cancel: 'إلغاء',
    }
  }[language];

  const statusOptions = [
    { value: '', label: t.all },
    { value: 'pending', label: t.pending },
    { value: 'processing', label: t.processing },
    { value: 'shipped', label: t.shipped },
    { value: 'delivered', label: t.delivered },
    { value: 'cancelled', label: t.cancelled },
  ];

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      shipped: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const filteredOrders = orders.filter((order: any) => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = !statusFilter || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className={`min-h-screen bg-gray-50 ${isRTL ? 'font-arabic' : ''}`}>
      <div className="ml-64 p-8">
        <h1 className="font-playfair text-3xl font-bold text-primary mb-8">{t.orders}</h1>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder={t.search}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-accent"
            >
              {statusOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-4 text-gray-500 text-sm font-semibold uppercase">{t.orderId}</th>
                  <th className="text-left py-3 px-4 text-gray-500 text-sm font-semibold uppercase">{t.customer}</th>
                  <th className="text-left py-3 px-4 text-gray-500 text-sm font-semibold uppercase">{t.total}</th>
                  <th className="text-left py-3 px-4 text-gray-500 text-sm font-semibold uppercase">{t.status}</th>
                  <th className="text-left py-3 px-4 text-gray-500 text-sm font-semibold uppercase">{t.date}</th>
                  <th className="text-left py-3 px-4 text-gray-500 text-sm font-semibold uppercase">{t.actions}</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order: any, index: number) => (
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
                        <span>{order.user?.firstName} {order.user?.lastName}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-playfair font-bold text-accent">{formatPrice(order.total, currency)}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-gray-500 text-sm">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title={t.view}>
                          <Eye className="w-4 h-4" />
                        </button>
                        {order.status === 'processing' && (
                          <button className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors" title={t.ship}>
                            <Truck className="w-4 h-4" />
                          </button>
                        )}
                        {order.status === 'shipped' && (
                          <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title={t.complete}>
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                        {order.status !== 'cancelled' && order.status !== 'delivered' && (
                          <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title={t.cancel}>
                            <XCircle className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;