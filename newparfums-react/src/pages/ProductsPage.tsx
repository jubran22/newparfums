import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter, Star, ShoppingCart } from 'lucide-react';
import { useQuery } from 'react-query';
import { productsAPI } from '@/services/api';
import { useAppStore } from '@/store';
import { formatPrice } from '@/utils';

const ProductsPage = () => {
  const { language, currency } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const isRTL = language === 'ar';

  const { data, isLoading } = useQuery(
    ['products', searchQuery, selectedCategory, selectedGrade, sortBy],
    () => productsAPI.getAll({
      search: searchQuery,
      category: selectedCategory,
      grade: selectedGrade,
      sort: sortBy,
      limit: '12',
    })
  );

  const t = {
    en: {
      title: 'Essential Oils',
      subtitle: 'Discover our curated selection of the world's finest essential oils',
      search: 'Search products...',
      filter: 'Filter',
      category: 'Category',
      grade: 'Grade',
      sort: 'Sort by',
      all: 'All',
      therapeutic: 'Therapeutic',
      premium: 'Premium',
      rare: 'Rare',
      royal: 'Royal',
      featured: 'Featured',
      priceLow: 'Price: Low to High',
      priceHigh: 'Price: High to Low',
      rating: 'Best Rated',
      newest: 'Newest',
      showing: 'Showing',
      of: 'of',
      products: 'products',
      addToCart: 'Add to Cart',
      viewDetails: 'View Details',
      noResults: 'No products found',
    },
    ar: {
      title: 'الزيوت العطرية',
      subtitle: 'اكتشف مجموعتنا المختارة من أجود الزيوت العطرية في العالم',
      search: 'ابحث عن منتجات...',
      filter: 'فلتر',
      category: 'الفئة',
      grade: 'الدرجة',
      sort: 'ترتيب حسب',
      all: 'الكل',
      therapeutic: 'علاجية',
      premium: 'فاخرة',
      rare: 'نادرة',
      royal: 'ملكية',
      featured: 'مميز',
      priceLow: 'السعر: من الأقل',
      priceHigh: 'السعر: من الأعلى',
      rating: 'الأعلى تقييماً',
      newest: 'الأحدث',
      showing: 'عرض',
      of: 'من',
      products: 'منتج',
      addToCart: 'أضف للسلة',
      viewDetails: 'عرض التفاصيل',
      noResults: 'لا توجد منتجات',
    }
  }[language];

  const categories = [
    { value: '', label: t.all },
    { value: 'essential-oils', label: isRTL ? 'زيوت عطرية' : 'Essential Oils' },
    { value: 'custom-blends', label: isRTL ? 'خلطات مخصصة' : 'Custom Blends' },
    { value: 'home-fragrances', label: isRTL ? 'روائح منزلية' : 'Home Fragrances' },
  ];

  const grades = [
    { value: '', label: t.all },
    { value: 'therapeutic', label: t.therapeutic },
    { value: 'premium', label: t.premium },
    { value: 'rare', label: t.rare },
    { value: 'royal', label: t.royal },
  ];

  const sortOptions = [
    { value: 'featured', label: t.featured },
    { value: 'price-low', label: t.priceLow },
    { value: 'price-high', label: t.priceHigh },
    { value: 'rating', label: t.rating },
    { value: 'newest', label: t.newest },
  ];

  const products = data?.data?.products || [];
  const total = data?.data?.total || 0;

  return (
    <div className={`min-h-screen bg-gray-50 pt-20 ${isRTL ? 'font-arabic' : ''}`}>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary-light to-primary py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-playfair text-4xl md:text-5xl font-bold text-white mb-4"
          >
            {t.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-xl mx-auto"
          >
            {t.subtitle}
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder={t.search}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-3 w-full md:w-auto">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-accent text-sm"
              >
                <option value="">{t.category}</option>
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>

              <select
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-accent text-sm"
              >
                <option value="">{t.grade}</option>
                {grades.map((grade) => (
                  <option key={grade.value} value={grade.value}>{grade.label}</option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-accent text-sm"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600 text-sm">
              {t.showing} {products.length} {t.of} {total} {t.products}
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm animate-pulse">
                  <div className="aspect-[4/3] bg-gray-200" />
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-1/3" />
                    <div className="h-6 bg-gray-200 rounded w-3/4" />
                    <div className="h-8 bg-gray-200 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">{t.noResults}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product: any, index: number) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100">
                    <Link to={`/products/${product.id}`} className="block">
                      <div className="aspect-[4/3] bg-gradient-to-br from-primary-light to-primary relative overflow-hidden">
                        <img
                          src={product.images?.[0] || 'https://via.placeholder.com/400x300'}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        {product.stock <= 10 && product.stock > 0 && (
                          <span className="absolute top-3 left-3 px-2 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
                            Low Stock
                          </span>
                        )}
                        {product.stock === 0 && (
                          <span className="absolute top-3 left-3 px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
                            Out of Stock
                          </span>
                        )}
                        {product.isFeatured && (
                          <span className="absolute top-3 right-3 px-2 py-1 bg-gradient-to-r from-accent to-accent-light text-primary text-xs font-bold rounded-full">
                            Featured
                          </span>
                        )}
                      </div>
                    </Link>

                    <div className="p-5">
                      <div className="text-accent text-xs font-semibold uppercase tracking-wider mb-2">
                        {product.brand}
                      </div>
                      <Link to={`/products/${product.id}`}>
                        <h3 className="font-playfair text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors line-clamp-2">
                          {product.name}
                        </h3>
                      </Link>

                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-4 h-4 ${star <= product.rating ? 'text-accent fill-accent' : 'text-gray-300'}`}
                            />
                          ))}
                        </div>
                        <span className="text-gray-500 text-sm">({product.reviewCount})</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-playfair text-2xl font-bold text-accent">
                            {formatPrice(product.price, currency)}
                          </span>
                          {product.comparePrice && (
                            <span className="text-gray-400 text-sm line-through ml-2">
                              {formatPrice(product.comparePrice, currency)}
                            </span>
                          )}
                        </div>
                        <button className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white hover:bg-accent hover:text-primary transition-colors">
                          <ShoppingCart className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;