
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAppContext } from '../store/AppContext';

const Navbar: React.FC = () => {
  const { cart, user, logout } = useAppContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const scrollToSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-2xl font-bold tracking-tight text-black">
              ELEGANCE<span className="text-gray-400">.</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-gray-600 hover:text-black transition-colors font-medium">الرئيسية</Link>
              <button 
                onClick={() => scrollToSection('shop')} 
                className="text-gray-600 hover:text-black transition-colors font-medium"
              >
                الفئات
              </button>
              {user?.role === 'admin' && (
                <Link to="/admin" className="text-indigo-600 font-bold hover:text-indigo-700">لوحة التحكم</Link>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative group">
              <Link to="/cart" className="p-2 text-gray-700 hover:text-black relative">
                <i className="fa-solid fa-cart-shopping text-xl"></i>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>

            {user ? (
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline-block text-sm text-gray-500 font-medium">{user.email}</span>
                <button 
                  onClick={() => { logout(); navigate('/'); }}
                  className="text-gray-700 hover:text-red-600 transition-colors"
                  title="تسجيل الخروج"
                >
                  <i className="fa-solid fa-arrow-right-from-bracket text-lg"></i>
                </button>
              </div>
            ) : (
              <Link to="/auth" className="text-sm font-bold text-black hover:underline">دخول</Link>
            )}

            <button 
              className="md:hidden p-2 text-black"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-3 shadow-lg animate-in slide-in-from-top duration-200">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="block py-2 text-gray-800 font-medium">الرئيسية</Link>
          <button 
            onClick={() => scrollToSection('shop')} 
            className="block py-2 text-gray-800 font-medium w-full text-right"
          >
            الفئات
          </button>
          {user?.role === 'admin' && (
            <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="block py-2 text-indigo-600 font-bold">لوحة التحكم</Link>
          )}
          {!user && (
            <Link to="/auth" onClick={() => setIsMenuOpen(false)} className="block py-2 text-gray-800 font-medium">تسجيل الدخول</Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
