import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import { useAppStore } from '@/store';

const NotFoundPage = () => {
  const { language } = useAppStore();
  const isRTL = language === 'ar';

  const t = {
    en: {
      title: 'Page Not Found',
      subtitle: 'The page you are looking for does not exist.',
      backHome: 'Back to Home',
      back: 'Go Back',
    },
    ar: {
      title: 'الصفحة غير موجودة',
      subtitle: 'الصفحة التي تبحث عنها غير موجودة.',
      backHome: 'العودة للرئيسية',
      back: 'رجوع',
    }
  }[language];

  return (
    <div className={`min-h-screen bg-gradient-to-br from-primary via-primary-light to-primary flex items-center justify-center ${isRTL ? 'font-arabic' : ''}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <div className="font-playfair text-9xl font-bold text-gradient mb-4">404</div>
        <h1 className="font-playfair text-3xl font-bold text-white mb-4">{t.title}</h1>
        <p className="text-white/60 mb-8">{t.subtitle}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/" className="btn-primary">
            <Home className="w-5 h-5" />
            {t.backHome}
          </Link>
          <button onClick={() => window.history.back()} className="btn-secondary">
            <ArrowLeft className="w-5 h-5" />
            {t.back}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;
