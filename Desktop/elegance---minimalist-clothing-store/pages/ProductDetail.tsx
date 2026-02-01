
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../store/AppContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart } = useAppContext();
  
  const product = products.find(p => p.id === id);

  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">المنتج غير موجود</h2>
        <button onClick={() => navigate('/')} className="mt-4 text-indigo-600 underline">العودة للرئيسية</button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      ...product,
      selectedSize,
      selectedColor,
      quantity
    });
    // Add simple feedback
    alert('تم إضافة المنتج إلى السلة بنجاح!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-gray-100">
            <img 
              src={product.images[activeImage]} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex gap-4">
            {product.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${activeImage === idx ? 'border-black' : 'border-transparent'}`}
              >
                <img src={img} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <nav className="mb-4">
            <ol className="flex text-sm text-gray-500 space-x-2 space-x-reverse">
              <li><button onClick={() => navigate('/')} className="hover:text-black">المتجر</button></li>
              <li>/</li>
              <li>{product.category}</li>
            </ol>
          </nav>

          <h1 className="text-4xl font-bold text-gray-900 mb-2">{product.name}</h1>
          <p className="text-2xl font-bold text-black mb-6">{product.price} ر.س</p>
          
          <div className="border-t border-b border-gray-100 py-6 mb-8">
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="space-y-8 mb-10">
            {/* Size Selector */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-4">المقاس</h3>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[50px] px-4 py-2 rounded-lg border transition-all ${
                      selectedSize === size 
                        ? 'bg-black text-white border-black' 
                        : 'bg-white text-gray-600 border-gray-200 hover:border-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selector */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-4">اللون</h3>
              <div className="flex flex-wrap gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-lg border transition-all ${
                      selectedColor === color 
                        ? 'bg-black text-white border-black' 
                        : 'bg-white text-gray-600 border-gray-200 hover:border-black'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-4">الكمية</h3>
              <div className="flex items-center gap-4 w-fit border border-gray-200 rounded-lg p-2">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded"
                >
                  <i className="fa-solid fa-minus"></i>
                </button>
                <span className="text-lg font-bold w-12 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded"
                >
                  <i className="fa-solid fa-plus"></i>
                </button>
              </div>
            </div>
          </div>

          <button 
            onClick={handleAddToCart}
            className="w-full bg-black text-white py-5 rounded-xl font-bold text-lg hover:bg-gray-900 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
          >
            <i className="fa-solid fa-cart-plus"></i>
            إضافة إلى السلة
          </button>

          <div className="mt-12 space-y-4">
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <i className="fa-solid fa-truck-fast text-xl w-6"></i>
              <span>شحن سريع مجاني للطلبات فوق 500 ر.س</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <i className="fa-solid fa-rotate-left text-xl w-6"></i>
              <span>استرجاع واستبدال خلال 14 يوم</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
