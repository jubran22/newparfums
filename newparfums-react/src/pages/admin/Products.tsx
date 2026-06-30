import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Search, Edit, Trash2, Eye } from 'lucide-react';
import { useQuery } from 'react-query';
import { productsAPI } from '@/services/api';
import { useAppStore } from '@/store';
import { formatPrice } from '@/utils';

const AdminProducts = () => {
  const { language, currency } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const isRTL = language === 'ar';

  const { data, isLoading } = useQuery('adminProducts', () => productsAPI.getAll({ limit: '50' }));
  const products = data?.data?.products || [];

  const t = {
    en: {
      products: 'Products',
      addProduct: 'Add Product',
      search: 'Search products...',
      name: 'Name',
      category: 'Category',
      price: 'Price',
      stock: 'Stock',
      status: 'Status',
      actions: 'Actions',
      active: 'Active',
      inactive: 'Inactive',
    },
    ar: {
      products: 'المنتجات',
      addProduct: 'إضافة منتج',
      search: 'ابحث عن منتجات...',
      name: 'الاسم',
      category: 'الفئة',
      price: 'السعر',
      stock: 'المخزون',
      status: 'الحالة',
      actions: 'الإجراءات',
      active: 'نشط',
      inactive: 'غير نشط',
    }
  }[language];

  const filteredProducts = products.filter((p: any) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`min-h-screen bg-gray-50 ${isRTL ? 'font-arabic' : ''}`}>
      <div className="ml-64 p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-playfair text-3xl font-bold text-primary">{t.products}</h1>
          <Link to="/admin/products/add" className="btn-primary">
            <Plus className="w-5 h-5" />
            {t.addProduct}
          </Link>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={t.search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-4 text-gray-500 text-sm font-semibold uppercase">{t.name}</th>
                  <th className="text-left py-3 px-4 text-gray-500 text-sm font-semibold uppercase">{t.category}</th>
                  <th className="text-left py-3 px-4 text-gray-500 text-sm font-semibold uppercase">{t.price}</th>
                  <th className="text-left py-3 px-4 text-gray-500 text-sm font-semibold uppercase">{t.stock}</th>
                  <th className="text-left py-3 px-4 text-gray-500 text-sm font-semibold uppercase">{t.status}</th>
                  <th className="text-left py-3 px-4 text-gray-500 text-sm font-semibold uppercase">{t.actions}</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product: any, index: number) => (
                  <motion.tr
                    key={product.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary-light to-primary rounded-lg overflow-hidden">
                          <img src={product.images?.[0] || 'https://via.placeholder.com/40'} alt="" className="w-full h-full object-cover" />
                        </div>
                        <span className="font-semibold text-primary">{product.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-gray-600 capitalize">{product.category}</td>
                    <td className="py-4 px-4 font-playfair font-bold text-accent">{formatPrice(product.price, currency)}</td>
                    <td className="py-4 px-4">
                      <span className={`font-semibold ${product.stock <= 10 ? 'text-red-500' : 'text-green-600'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${product.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                        {product.isActive ? t.active : t.inactive}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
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

export default AdminProducts;