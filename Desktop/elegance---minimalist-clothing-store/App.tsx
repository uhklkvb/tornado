
import React from 'react';
import { MemoryRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './store/AppContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Auth from './pages/Auth';
import Admin from './pages/Admin';
import Checkout from './pages/Checkout';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Footer = () => (
  <footer className="bg-black text-white py-16 mt-20">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-2">
        <h3 className="text-2xl font-bold mb-6">ELEGANCE.</h3>
        <p className="text-gray-400 max-w-sm">
          وجهتك الأولى للأناقة العصرية والجودة الفائقة. نحن نؤمن بأن الملابس ليست مجرد مظهر، بل هي تعبير عن الشخصية.
        </p>
      </div>
      <div>
        <h4 className="font-bold mb-6">روابط سريعة</h4>
        <ul className="space-y-3 text-gray-400">
          <li><button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="hover:text-white transition-colors">عن الشركة</button></li>
          <li><button className="hover:text-white transition-colors">سياسة الخصوصية</button></li>
          <li><button className="hover:text-white transition-colors">الشحن والتوصيل</button></li>
          <li><button className="hover:text-white transition-colors">تواصل معنا</button></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-6">تابعنا</h4>
        <div className="flex gap-4 text-2xl">
          <a href="#" className="hover:text-gray-400 transition-colors"><i className="fa-brands fa-instagram"></i></a>
          <a href="#" className="hover:text-gray-400 transition-colors"><i className="fa-brands fa-x-twitter"></i></a>
          <a href="#" className="hover:text-gray-400 transition-colors"><i className="fa-brands fa-tiktok"></i></a>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
      © {new Date().getFullYear()} Elegance Store. جميع الحقوق محفوظة.
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
};

export default App;
