import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { cartAPI } from '@/services/api';
import { useAppStore, useAuthStore } from '@/store';
import { formatPrice } from '@/utils';
import toast from 'react-hot-toast';

const CartPage = () => {
  const { language, currency } = useAppStore();
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const isRTL = language === 'ar';

  const { data: cartData, isLoading } = useQuery('cart', cartAPI.getCart, {
    enabled: isAuthenticated,
  });

  const cart = cartData?.data;

  const updateMutation = useMutation(
    ({ itemId, quantity }: { itemId: string; quantity: number }) =>
      cartAPI.updateQuantity(itemId, quantity),
    {
      onSuccess: () => queryClient.invalidateQueries('cart'),
    }
  );

  const removeMutation = useMutation(
    (itemId: string) => cartAPI.removeItem(itemId),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('cart');
        toast.success(isRTL ? 'تمت الإزالة' : 'Item removed');
      },
    }
  );

  const t = {
    en: {
      title: 'Shopping Cart',
      empty: 'Your cart is empty',
      continueShopping: 'Continue Shopping',
      product: 'Product',
      price: 'Price',
      quantity: 'Quantity',
      total: 'Total',
      subtotal: 'Subtotal',
      shipping: 'Shipping',
      discount: 'Discount',
      orderTotal: 'Order Total',
      checkout: 'Proceed to Checkout',
      remove: 'Remove',
      loginRequired: 'Please login to view your cart',
      login: 'Login',
    },
    ar: {
      title: 'سلة المشتريات',
      empty: 'سلة المشتريات فارغة',
      continueShopping: 'مواصلة التسوق',
      product: 'المنتج',
      price: 'السعر',
      quantity: 'الكمية',
      total: 'الإجمالي',
      subtotal: 'المجموع الفرعي',
      shipping: 'الشحن',
      discount: 'الخصم',
      orderTotal: 'إجمالي الطلب',
      checkout: 'المتابعة للدفع',
      remove: 'إزالة',
      loginRequired: 'يرجى تسجيل الدخول لعرض السلة',
      login: 'تسجيل الدخول',
    }
  }[language];

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-4">{t.loginRequired}</p>
          <button onClick={() => navigate('/login')} className="btn-primary">
            {t.login}
          </button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-accent border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg mb-4">{t.empty}</p>
          <Link to="/products" className="btn-primary">
            {t.continueShopping}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gray-50 pt-20 ${isRTL ? 'font-arabic' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="font-playfair text-3xl font-bold text-primary mb-8">{t.title}</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.items.map((item: any, index: number) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex gap-6"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-primary-light to-primary rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={item.product.images?.[0] || 'https://via.placeholder.com/100'}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <Link to={`/products/${item.product.id}`}>
                      <h3 className="font-playfair text-lg font-bold text-primary hover:text-accent transition-colors">
                        {item.product.name}
                      </h3>
                    </Link>
                    <button
                      onClick={() => removeMutation.mutate(item.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-accent font-semibold mb-4">
                    {formatPrice(item.price, currency)}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-gray-200 rounded-xl">
                      <button
                        onClick={() => updateMutation.mutate({ itemId: item.id, quantity: item.quantity - 1 })}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 rounded-l-xl"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-10 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateMutation.mutate({ itemId: item.id, quantity: item.quantity + 1 })}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 rounded-r-xl"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <span className="font-playfair text-xl font-bold text-primary">
                      {formatPrice(item.total, currency)}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <h2 className="font-playfair text-xl font-bold text-primary mb-6">
                {t.orderTotal}
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>{t.subtotal}</span>
                  <span>{formatPrice(cart.subtotal, currency)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>{t.shipping}</span>
                  <span>{formatPrice(cart.shippingCost, currency)}</span>
                </div>
                {cart.discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>{t.discount}</span>
                    <span>-{formatPrice(cart.discount, currency)}</span>
                  </div>
                )}
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between">
                    <span className="font-bold text-primary">{t.orderTotal}</span>
                    <span className="font-playfair text-2xl font-bold text-accent">
                      {formatPrice(cart.total, currency)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full btn-primary justify-center"
              >
                {t.checkout}
                <ArrowRight className="w-5 h-5" />
              </button>

              <Link
                to="/products"
                className="w-full text-center text-gray-500 hover:text-accent mt-4 block text-sm"
              >
                {t.continueShopping}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;