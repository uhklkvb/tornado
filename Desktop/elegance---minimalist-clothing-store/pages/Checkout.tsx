
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../store/AppContext';

const Checkout: React.FC = () => {
  const { cart, createOrder, user } = useAppContext();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: user?.email || '',
    address: '',
    city: '',
    phone: ''
  });

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const total = subtotal + (subtotal > 500 ? 0 : 35);

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      createOrder({
        items: cart,
        total,
        customerName: formData.name,
        customerEmail: formData.email
      });
      setIsProcessing(false);
      alert('تم استلام طلبك بنجاح! شكراً لتسوقك معنا.');
      navigate('/');
    }, 2000);
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold mb-8">معلومات الشحن</h2>
          <form id="checkout-form" onSubmit={handleOrder} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">الاسم بالكامل</label>
              <input required type="text" className="w-full p-3 border rounded-xl" placeholder="أحمد محمد" 
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">البريد الإلكتروني</label>
              <input required type="email" className="w-full p-3 border rounded-xl" placeholder="name@example.com"
                value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">العنوان</label>
              <input required type="text" className="w-full p-3 border rounded-xl" placeholder="الشارع، الحي"
                value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">المدينة</label>
                <input required type="text" className="w-full p-3 border rounded-xl" placeholder="الرياض"
                  value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">رقم الجوال</label>
                <input required type="tel" className="w-full p-3 border rounded-xl" placeholder="05XXXXXXXX"
                  value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
              </div>
            </div>

            <h2 className="text-2xl font-bold mt-12 mb-8">طريقة الدفع</h2>
            <div className="space-y-4">
              <label className={`flex items-center gap-4 p-4 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-black bg-gray-50' : 'border-gray-200'}`}>
                <input type="radio" name="payment" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="accent-black" />
                <div className="flex-grow">
                  <p className="font-bold">بطاقة ائتمان / مدى</p>
                  <p className="text-xs text-gray-500">دفع آمن عبر بوابة مشفرة</p>
                </div>
                <div className="flex gap-2 text-2xl text-gray-400">
                  <i className="fa-brands fa-cc-visa"></i>
                  <i className="fa-brands fa-cc-mastercard"></i>
                </div>
              </label>
              <label className={`flex items-center gap-4 p-4 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-black bg-gray-50' : 'border-gray-200'}`}>
                <input type="radio" name="payment" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="accent-black" />
                <div className="flex-grow">
                  <p className="font-bold">الدفع عند الاستلام</p>
                  <p className="text-xs text-gray-500">رسوم إضافية 15 ر.س</p>
                </div>
                <i className="fa-solid fa-money-bill-wave text-2xl text-gray-400"></i>
              </label>
            </div>
          </form>
        </div>

        <div className="lg:pl-12">
          <div className="bg-white p-8 rounded-3xl border sticky top-24 shadow-sm">
            <h2 className="text-xl font-bold mb-6">ملخص الطلب</h2>
            <div className="max-h-60 overflow-y-auto mb-6 space-y-4 pr-2">
              {cart.map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <img src={item.images[0]} className="w-16 h-16 rounded object-cover" />
                  <div className="flex-grow">
                    <p className="font-medium text-sm">{item.name}</p>
                    <p className="text-xs text-gray-400">الكمية: {item.quantity}</p>
                  </div>
                  <p className="font-bold text-sm">{item.price * item.quantity} ر.س</p>
                </div>
              ))}
            </div>
            <div className="space-y-4 pt-4 border-t">
              <div className="flex justify-between text-gray-600">
                <span>المجموع الفرعي</span>
                <span>{subtotal} ر.س</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>رسوم الشحن</span>
                <span>{subtotal > 500 ? 'مجاني' : '35 ر.س'}</span>
              </div>
              {paymentMethod === 'cod' && (
                <div className="flex justify-between text-gray-600">
                  <span>رسوم الدفع عند الاستلام</span>
                  <span>15 ر.س</span>
                </div>
              )}
              <div className="flex justify-between text-xl font-bold pt-4 border-t text-black">
                <span>الإجمالي</span>
                <span>{total + (paymentMethod === 'cod' ? 15 : 0)} ر.س</span>
              </div>
            </div>
            <button 
              form="checkout-form"
              disabled={isProcessing}
              className={`w-full bg-black text-white py-4 rounded-xl font-bold mt-8 transition-all ${isProcessing ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-800'}`}
            >
              {isProcessing ? 'جاري معالجة الطلب...' : 'تأكيد الطلب'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
