import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Heart, Share2, ChevronRight, Minus, Plus, Truck, Shield, RotateCcw } from 'lucide-react';
import { useQuery } from 'react-query';
import { productsAPI, cartAPI } from '@/services/api';
import { useAppStore, useAuthStore } from '@/store';
import { formatPrice } from '@/utils';
import toast from 'react-hot-toast';

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { language, currency } = useAppStore();
  const { isAuthenticated } = useAuthStore();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');

  const isRTL = language === 'ar';

  const { data: productData, isLoading } = useQuery(
    ['product', id],
    () => productsAPI.getById(id!)
  );

  const product = productData?.data;

  const t = {
    en: {
      back: 'Back to Store',
      brand: 'Brand',
      grade: 'Grade',
      extraction: 'Extraction',
      origin: 'Origin',
      certification: 'Certification',
      quantity: 'Quantity',
      addToCart: 'Add to Cart',
      buyNow: 'Buy Now',
      wishlist: 'Add to Wishlist',
      share: 'Share',
      description: 'Description',
      specifications: 'Specifications',
      reviews: 'Reviews',
      shipping: 'Shipping',
      freeShipping: 'Free shipping on orders over',
      securePayment: 'Secure Payment',
      easyReturns: 'Easy Returns',
      relatedProducts: 'Related Products',
      inStock: 'In Stock',
      lowStock: 'Low Stock',
      outOfStock: 'Out of Stock',
    },
    ar: {
      back: 'العودة للمتجر',
      brand: 'العلامة',
      grade: 'الدرجة',
      extraction: 'الاستخراج',
      origin: 'الأصل',
      certification: 'الشهادة',
      quantity: 'الكمية',
      addToCart: 'أضف للسلة',
      buyNow: 'اشتري الآن',
      wishlist: 'أضف للمفضلة',
      share: 'مشاركة',
      description: 'الوصف',
      specifications: 'المواصفات',
      reviews: 'التقييمات',
      shipping: 'الشحن',
      freeShipping: 'شحن مجاني للطلبات فوق',
      securePayment: 'دفع آمن',
      easyReturns: 'إرجاع سهل',
      relatedProducts: 'منتجات ذات صلة',
      inStock: 'متوفر',
      lowStock: 'كمية منخفضة',
      outOfStock: 'غير متوفر',
    }
  }[language];

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error(isRTL ? 'يرجى تسجيل الدخول أولاً' : 'Please login first');
      return;
    }
    try {
      await cartAPI.addItem(id!, quantity);
      toast.success(isRTL ? 'تمت الإضافة للسلة' : 'Added to cart');
    } catch (error) {
      toast.error(isRTL ? 'حدث خطأ' : 'An error occurred');
    }
  };

  const getStockStatus = () => {
    if (!product) return null;
    if (product.stock === 0) return { text: t.outOfStock, color: 'text-red-500' };
    if (product.stock <= 10) return { text: `${t.lowStock} (${product.stock})`, color: 'text-orange-500' };
    return { text: t.inStock, color: 'text-green-500' };
  };

  const stockStatus = getStockStatus();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-accent border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <p className="text-gray-500">Product not found</p>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gray-50 pt-20 ${isRTL ? 'font-arabic' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-accent">{isRTL ? 'الرئيسية' : 'Home'}</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/products" className="hover:text-accent">{isRTL ? 'المنتجات' : 'Products'}</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-primary">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="aspect-square bg-gradient-to-br from-primary-light to-primary rounded-2xl overflow-hidden mb-4">
              <img
                src={product.images?.[selectedImage] || 'https://via.placeholder.com/600'}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-3">
              {product.images?.map((img: string, index: number) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === index ? 'border-accent' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="text-accent text-sm font-semibold uppercase tracking-wider mb-2">
              {product.brand}
            </div>
            <h1 className="font-playfair text-3xl md:text-4xl font-bold text-primary mb-4">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-5 h-5 ${star <= product.rating ? 'text-accent fill-accent' : 'text-gray-300'}`}
                  />
                ))}
              </div>
              <span className="text-gray-500">({product.reviewCount} {isRTL ? 'تقييم' : 'reviews'})</span>
              {stockStatus && (
                <span className={`font-semibold ${stockStatus.color}`}>{stockStatus.text}</span>
              )}
            </div>

            <div className="flex items-baseline gap-4 mb-8">
              <span className="font-playfair text-4xl font-bold text-accent">
                {formatPrice(product.price, currency)}
              </span>
              {product.comparePrice && (
                <span className="text-2xl text-gray-400 line-through">
                  {formatPrice(product.comparePrice, currency)}
                </span>
              )}
            </div>

            <p className="text-gray-600 leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-8">
              <span className="font-semibold text-primary">{t.quantity}:</span>
              <div className="flex items-center border border-gray-200 rounded-xl">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 rounded-l-xl"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 rounded-r-xl"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 btn-primary justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="w-5 h-5" />
                {t.addToCart}
              </button>
              <button className="flex-1 btn-secondary justify-center border-primary text-primary hover:bg-primary hover:text-white">
                <Heart className="w-5 h-5" />
                {t.wishlist}
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl">
                <Truck className="w-6 h-6 text-accent mb-2" />
                <span className="text-xs text-gray-600">{t.freeShipping} {formatPrice(200, currency)}</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl">
                <Shield className="w-6 h-6 text-accent mb-2" />
                <span className="text-xs text-gray-600">{t.securePayment}</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl">
                <RotateCcw className="w-6 h-6 text-accent mb-2" />
                <span className="text-xs text-gray-600">{t.easyReturns}</span>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-t border-gray-200 pt-8">
              <div className="flex gap-8 mb-6">
                {['description', 'specifications', 'reviews', 'shipping'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-2 border-b-2 font-semibold transition-colors ${
                      activeTab === tab
                        ? 'border-accent text-accent'
                        : 'border-transparent text-gray-500 hover:text-primary'
                    }`}
                  >
                    {t[tab as keyof typeof t]}
                  </button>
                ))}
              </div>

              <div className="text-gray-600 leading-relaxed">
                {activeTab === 'description' && <p>{product.description}</p>}
                {activeTab === 'specifications' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div><strong>{t.brand}:</strong> {product.brand}</div>
                    <div><strong>{t.grade}:</strong> {product.grade}</div>
                    <div><strong>SKU:</strong> {product.sku}</div>
                    <div><strong>{t.origin}:</strong> {product.origin || 'N/A'}</div>
                  </div>
                )}
                {activeTab === 'reviews' && <p>Reviews coming soon...</p>}
                {activeTab === 'shipping' && <p>Shipping information coming soon...</p>}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;