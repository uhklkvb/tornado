
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../store/AppContext';
import { CATEGORIES } from '../constants';
import { Category } from '../types';

const Home: React.FC = () => {
  const { products } = useAppContext();
  const [activeCategory, setActiveCategory] = useState<Category>('الكل');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCategory = activeCategory === 'الكل' || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, searchQuery]);

  const scrollToShop = () => {
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://picsum.photos/seed/fashion_hero/1920/1080" 
          alt="Hero" 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.4]"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            الأناقة في أبسط صورها
          </h1>
          <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
            اكتشف مجموعتنا الجديدة من الملابس المصممة بعناية لتناسب ذوقك الرفيع. جودة تدوم طويلاً وتصميم لا يندثر.
          </p>
          <button 
            onClick={scrollToShop}
            className="bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition-all transform hover:scale-105 inline-block"
          >
            تسوق الآن
          </button>
        </div>
      </section>

      {/* Main Content */}
      <main id="shop" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full border transition-all font-medium ${
                  activeCategory === cat 
                    ? 'bg-black text-white border-black shadow-md' 
                    : 'bg-white text-gray-600 border-gray-200 hover:border-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="relative">
            <input 
              type="text"
              placeholder="ابحث عن منتج..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-80 pr-10 pl-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black"
            />
            <i className="fa-solid fa-magnifying-glass absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
            {filteredProducts.map(product => (
              <Link 
                key={product.id} 
                to={`/product/${product.id}`}
                className="group flex flex-col"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-gray-100 mb-4 shadow-sm group-hover:shadow-md transition-shadow">
                  <img 
                    src={product.images[0]} 
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {product.stock < 5 && (
                    <span className="absolute top-4 right-4 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-md shadow-sm">
                      كمية محدودة!
                    </span>
                  )}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-5 transition-all duration-300"></div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-base font-bold text-gray-900 group-hover:text-black">{product.name}</h3>
                    <p className="text-xs text-gray-500 font-medium">{product.category}</p>
                  </div>
                  <p className="text-lg font-bold text-black">{product.price} ر.س</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-white rounded-3xl border border-dashed border-gray-200">
            <i className="fa-solid fa-magnifying-glass text-5xl text-gray-200 mb-4"></i>
            <p className="text-xl text-gray-500">لم يتم العثور على منتجات تطابق بحثك.</p>
            <button onClick={() => { setActiveCategory('الكل'); setSearchQuery(''); }} className="mt-4 text-black underline font-medium">مسح التصفية</button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
