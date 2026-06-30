import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { useAppStore } from '@/store';

const Footer = () => {
  const { language } = useAppStore();

  const isRTL = language === 'ar';

  const footerLinks = {
    company: [
      { name: isRTL ? 'من نحن' : 'About Us', path: '/about' },
      { name: isRTL ? 'خدماتنا' : 'Services', path: '/services' },
      { name: isRTL ? 'تواصل معنا' : 'Contact', path: '/contact' },
    ],
    products: [
      { name: isRTL ? 'الزيوت العطرية' : 'Essential Oils', path: '/products?category=essential-oils' },
      { name: isRTL ? 'الخلطات المخصصة' : 'Custom Blends', path: '/products?category=custom-blends' },
      { name: isRTL ? 'روائح المنزل' : 'Home Fragrances', path: '/products?category=home-fragrances' },
    ],
    support: [
      { name: isRTL ? 'الأسئلة الشائعة' : 'FAQ', path: '/faq' },
      { name: isRTL ? 'سياسة الشحن' : 'Shipping Policy', path: '/shipping' },
      { name: isRTL ? 'سياسة الإرجاع' : 'Return Policy', path: '/returns' },
    ],
  };

  return (
    <footer className="bg-primary border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent-light rounded-full flex items-center justify-center">
                <span className="text-primary font-bold">N</span>
              </div>
              <span className="text-white font-playfair text-xl font-bold">
                NEW <span className="text-accent">PARFUMS</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed">
              {isRTL 
                ? 'زيوت عطرية فاخرة وتصنيع عطور فاخرة. نصنع جواهر نقية تعرف الأناقة منذ 1995.'
                : 'Premium essential oils and luxury fragrance manufacturing. Crafting pure essences that define elegance since 1995.'
              }
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-accent hover:border-accent transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              {isRTL ? 'الشركة' : 'Company'}
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-white/50 hover:text-accent text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              {isRTL ? 'المنتجات' : 'Products'}
            </h3>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-white/50 hover:text-accent text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              {isRTL ? 'تواصل معنا' : 'Contact'}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-white/50 text-sm">
                <MapPin className="w-4 h-4 text-accent" />
                Dubai, UAE
              </li>
              <li className="flex items-center gap-3 text-white/50 text-sm">
                <Phone className="w-4 h-4 text-accent" />
                +971 4 000 0000
              </li>
              <li className="flex items-center gap-3 text-white/50 text-sm">
                <Mail className="w-4 h-4 text-accent" />
                info@newparfums.com
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-sm">
            © 2026 NEW PARFUMS. {isRTL ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-white/30 hover:text-accent text-sm transition-colors">
              {isRTL ? 'سياسة الخصوصية' : 'Privacy Policy'}
            </Link>
            <Link to="/terms" className="text-white/30 hover:text-accent text-sm transition-colors">
              {isRTL ? 'شروط الاستخدام' : 'Terms of Service'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;