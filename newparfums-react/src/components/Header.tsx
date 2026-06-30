import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Globe, Menu, X, Search } from 'lucide-react';
import { useAuthStore } from '@/store';
import { useAppStore } from '@/store';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuthStore();
  const { language, setLanguage, currency, setCurrency } = useAppStore();
  const navigate = useNavigate();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  const toggleCurrency = () => {
    setCurrency(currency === 'USD' ? 'SAR' : 'USD');
  };

  const navLinks = [
    { name: language === 'en' ? 'Home' : 'الرئيسية', path: '/' },
    { name: language === 'en' ? 'Products' : 'المنتجات', path: '/products' },
    { name: language === 'en' ? 'Custom Blends' : 'الخلطات', path: '/products?category=custom-blends' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-accent-light rounded-full flex items-center justify-center">
              <span className="text-primary font-bold text-sm">N</span>
            </div>
            <span className="text-white font-playfair text-xl font-bold">
              NEW <span className="text-accent">PARFUMS</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-white/70 hover:text-accent text-sm font-medium uppercase tracking-wider transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <button className="text-white/70 hover:text-accent transition-colors">
              <Search className="w-5 h-5" />
            </button>

            {/* Language */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 text-white/70 hover:text-accent text-sm font-medium transition-colors"
            >
              <Globe className="w-4 h-4" />
              {language.toUpperCase()}
            </button>

            {/* Currency */}
            <button
              onClick={toggleCurrency}
              className="text-white/70 hover:text-accent text-sm font-medium transition-colors"
            >
              {currency}
            </button>

            {/* Cart */}
            <Link to="/cart" className="relative text-white/70 hover:text-accent transition-colors">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-accent text-primary text-xs font-bold rounded-full flex items-center justify-center">
                0
              </span>
            </Link>

            {/* User */}
            {isAuthenticated ? (
              <div className="relative group">
                <button className="flex items-center gap-2 text-white/70 hover:text-accent transition-colors">
                  <User className="w-5 h-5" />
                  <span className="text-sm hidden lg:block">{user?.firstName}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-primary-light rounded-xl border border-white/10 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <Link to="/admin" className="block px-4 py-2 text-white/70 hover:text-accent hover:bg-white/5">
                    {language === 'en' ? 'Dashboard' : 'لوحة التحكم'}
                  </Link>
                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-2 text-white/70 hover:text-accent hover:bg-white/5"
                  >
                    {language === 'en' ? 'Logout' : 'تسجيل الخروج'}
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-gradient-to-r from-accent to-accent-light text-primary px-4 py-2 rounded-full text-sm font-bold hover:shadow-lg transition-all"
              >
                {language === 'en' ? 'Login' : 'دخول'}
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white/70 hover:text-accent transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-primary-light border-t border-white/10">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className="block text-white/70 hover:text-accent text-sm font-medium uppercase tracking-wider py-2"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;