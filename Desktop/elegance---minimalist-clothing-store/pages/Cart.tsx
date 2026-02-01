
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../store/AppContext';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity } = useAppContext();
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 500 || cart.length === 0 ? 0 : 35;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <div className="mb-8">
          <i className="fa-solid fa-cart-shopping text-7xl text-gray-200"></i>
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">سلة التسوق فارغة</h2>
        <p className="text-gray-500 mb-10">يبدو أنك لم تضف أي منتجات إلى سلتك بعد.</p>
        <Link to="/" className="bg-black text-white px-8 py-3 rounded-lg font-bold hover:bg-gray-800 transition-all">
          ابدأ التسوق الآن
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-10">سلة التسوق</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Items List */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item, idx) => (
            <div key={`${item.id}-${idx}`} className="flex flex-col sm:flex-row gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
              <div className="w-full sm:w-32 h-40 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-grow flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                    <div className="flex gap-3 text-sm text-gray-500 mt-1">
                      <span>المقاس: {item.selectedSize}</span>
                      <span className="text-gray-300">|</span>
                      <span>اللون: {item.selectedColor}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </div>

                <div className="flex justify-between items-end mt-4">
                  <div className="flex items-center gap-3 border rounded-lg px-2 py-1">
                    <button onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, -1)} className="p-1 hover:text-indigo-600">
                      <i className="fa-solid fa-minus text-xs"></i>
                    </button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, 1)} className="p-1 hover:text-indigo-600">
                      <i className="fa-solid fa-plus text-xs"></i>
                    </button>
                  </div>
                  <p className="font-bold text-lg">{item.price * item.quantity} ر.س</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold mb-6">ملخص الطلب</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-600">
                <span>المجموع الفرعي</span>
                <span>{subtotal} ر.س</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>الشحن</span>
                <span>{shipping === 0 ? 'مجاني' : `${shipping} ر.س`}</span>
              </div>
              <div className="pt-4 border-t flex justify-between font-bold text-xl text-black">
                <span>الإجمالي</span>
                <span>{total} ر.س</span>
              </div>
            </div>
            
            <button 
              onClick={() => navigate('/checkout')}
              className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-all"
            >
              إتمام الشراء
            </button>

            <div className="mt-6 flex flex-col gap-4 text-xs text-center text-gray-400">
              <p>نحن نقبل:</p>
              <div className="flex justify-center gap-4 text-2xl">
                <i className="fa-brands fa-cc-visa"></i>
                <i className="fa-brands fa-cc-mastercard"></i>
                <i className="fa-brands fa-apple-pay"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
