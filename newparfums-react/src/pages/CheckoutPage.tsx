import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, Truck, Shield, ChevronRight } from 'lucide-react';
import { useQuery } from 'react-query';
import { cartAPI, ordersAPI, shippingAPI } from '@/services/api';
import { useAppStore, useAuthStore } from '@/store';
import { formatPrice } from '@/utils';
import toast from 'react-hot-toast';

const CheckoutPage = () => {
  const { language, currency } = useAppStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedAddress, setSelectedAddress] = useState('');
  const [selectedShipping, setSelectedShipping] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('myfatoorah');

  const isRTL = language === 'ar';

  const { data: cartData } = useQuery('cart', cartAPI.getCart);
  const { data: shippingData } = useQuery('shippingMethods', shippingAPI.getMethods);

  const cart = cartData?.data;
  const shippingMethods = shippingData?.data?.methods || [];

  const t = {
    en: {
      title: 'Checkout',
      step1: 'Shipping',
      step2: 'Payment',
      step3: 'Review',
      shippingAddress: 'Shipping Address',
      addNewAddress: 'Add New Address',
      selectShipping: 'Select Shipping Method',
      paymentMethod: 'Payment Method',
      creditCard: 'Credit Card',
      applePay: 'Apple Pay',
      stcPay: 'STC Pay',
      myfatoorah: 'MyFatoorah',
      orderSummary: 'Order Summary',
      subtotal: 'Subtotal',
      shipping: 'Shipping',
      total: 'Total',
      placeOrder: 'Place Order',
      back: 'Back',
      continue: 'Continue',
      securePayment: 'Secure SSL Encryption',
    },
    ar: {
      title: 'إتمام الطلب',
      step1: 'الشحن',
      step2: 'الدفع',
      step3: 'المراجعة',
      shippingAddress: 'عنوان الشحن',
      addNewAddress: 'إضافة عنوان جديد',
      selectShipping: 'اختر طريقة الشحن',
      paymentMethod: 'طريقة الدفع',
      creditCard: 'بطاقة ائتمان',
      applePay: 'آبل باي',
      stcPay: 'STC Pay',
      myfatoorah: 'ماي فاتورة',
      orderSummary: 'ملخص الطلب',
      subtotal: 'المجموع الفرعي',
      shipping: 'الشحن',
      total: 'الإجمالي',
      placeOrder: 'تأكيد الطلب',
      back: 'رجوع',
      continue: 'متابعة',
      securePayment: 'تشفير SSL آمن',
    }
  }[language];

  const handlePlaceOrder = async () => {
    try {
      const orderData = {
        shippingAddress: user?.addresses?.find((a: any) => a.id === selectedAddress),
        shippingMethod: shippingMethods.find((m: any) => m.id === selectedShipping),
        paymentMethod: selectedPayment,
      };

      const response = await ordersAPI.create(orderData);
      toast.success(isRTL ? 'تم إنشاء الطلب بنجاح' : 'Order placed successfully');
      navigate('/orders');
    } catch (error) {
      toast.error(isRTL ? 'حدث خطأ' : 'An error occurred');
    }
  };

  if (!cart || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <p className="text-gray-500">{isRTL ? 'السلة فارغة' : 'Cart is empty'}</p>
      </div>
    );
  }

  const steps = [
    { number: 1, title: t.step1 },
    { number: 2, title: t.step2 },
    { number: 3, title: t.step3 },
  ];

  return (
    <div className={`min-h-screen bg-gray-50 pt-20 ${isRTL ? 'font-arabic' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="font-playfair text-3xl font-bold text-primary mb-8">{t.title}</h1>

        {/* Steps */}
        <div className="flex items-center gap-4 mb-8">
          {steps.map((s, index) => (
            <div key={s.number} className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                step >= s.number ? 'bg-accent text-primary' : 'bg-gray-200 text-gray-500'
              }`}>
                {s.number}
              </div>
              <span className={`font-semibold ${step >= s.number ? 'text-primary' : 'text-gray-400'}`}>
                {s.title}
              </span>
              {index < steps.length - 1 && (
                <ChevronRight className="w-5 h-5 text-gray-300" />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                {/* Addresses */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h2 className="font-playfair text-xl font-bold text-primary mb-4">
                    {t.shippingAddress}
                  </h2>
                  <div className="grid gap-4">
                    {user?.addresses?.map((address: any) => (
                      <label
                        key={address.id}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          selectedAddress === address.id
                            ? 'border-accent bg-accent/5'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="address"
                          value={address.id}
                          checked={selectedAddress === address.id}
                          onChange={() => setSelectedAddress(address.id)}
                          className="sr-only"
                        />
                        <div className="font-semibold text-primary">{address.label}</div>
                        <div className="text-gray-600 text-sm">{address.street}</div>
                        <div className="text-gray-600 text-sm">{address.city}, {address.country}</div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Shipping Methods */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h2 className="font-playfair text-xl font-bold text-primary mb-4">
                    {t.selectShipping}
                  </h2>
                  <div className="grid gap-4">
                    {shippingMethods.map((method: any) => (
                      <label
                        key={method.id}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                          selectedShipping === method.id
                            ? 'border-accent bg-accent/5'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="shipping"
                          value={method.id}
                          checked={selectedShipping === method.id}
                          onChange={() => setSelectedShipping(method.id)}
                          className="sr-only"
                        />
                        <div>
                          <div className="font-semibold text-primary">{method.name}</div>
                          <div className="text-gray-500 text-sm">{method.estimatedDays}</div>
                        </div>
                        <div className="font-playfair text-lg font-bold text-accent">
                          {formatPrice(method.baseRate, currency)}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <h2 className="font-playfair text-xl font-bold text-primary mb-4">
                  {t.paymentMethod}
                </h2>
                <div className="grid gap-4">
                  {[
                    { id: 'myfatoorah', name: t.myfatoorah, icon: CreditCard },
                    { id: 'credit-card', name: t.creditCard, icon: CreditCard },
                    { id: 'apple-pay', name: t.applePay, icon: CreditCard },
                    { id: 'stc-pay', name: t.stcPay, icon: CreditCard },
                  ].map((method) => (
                    <label
                      key={method.id}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-4 ${
                        selectedPayment === method.id
                          ? 'border-accent bg-accent/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={selectedPayment === method.id}
                        onChange={() => setSelectedPayment(method.id)}
                        className="sr-only"
                      />
                      <method.icon className="w-6 h-6 text-accent" />
                      <span className="font-semibold text-primary">{method.name}</span>
                    </label>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-2 text-green-600 text-sm">
                  <Shield className="w-4 h-4" />
                  {t.securePayment}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <h2 className="font-playfair text-xl font-bold text-primary mb-4">
                  {t.orderSummary}
                </h2>
                <div className="space-y-4">
                  {cart.items.map((item: any) => (
                    <div key={item.id} className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary-light to-primary rounded-lg overflow-hidden">
                        <img
                          src={item.product.images?.[0] || 'https://via.placeholder.com/64'}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-primary">{item.product.name}</div>
                        <div className="text-gray-500 text-sm">Qty: {item.quantity}</div>
                      </div>
                      <div className="font-playfair font-bold text-accent">
                        {formatPrice(item.total, currency)}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-6">
              {step > 1 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-3 border border-gray-200 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                >
                  {t.back}
                </button>
              )}
              {step < 3 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  className="ml-auto btn-primary"
                >
                  {t.continue}
                </button>
              ) : (
                <button
                  onClick={handlePlaceOrder}
                  className="ml-auto btn-primary"
                >
                  {t.placeOrder}
                </button>
              )}
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <h2 className="font-playfair text-xl font-bold text-primary mb-6">
                {t.orderSummary}
              </h2>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>{t.subtotal}</span>
                  <span>{formatPrice(cart.subtotal, currency)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>{t.shipping}</span>
                  <span>
                    {selectedShipping
                      ? formatPrice(shippingMethods.find((m: any) => m.id === selectedShipping)?.baseRate || 0, currency)
                      : '-'
                    }
                  </span>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between">
                    <span className="font-bold text-primary">{t.total}</span>
                    <span className="font-playfair text-2xl font-bold text-accent">
                      {formatPrice(cart.total, currency)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;