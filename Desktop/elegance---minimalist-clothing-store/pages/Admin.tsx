
import React, { useState, useRef } from 'react';
import { useAppContext } from '../store/AppContext';
import { Product, Category } from '../types';
import { CATEGORIES } from '../constants';

const Admin: React.FC = () => {
  const { products, addProduct, removeProduct, orders, user } = useAppContext();
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // New product form state
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    price: 0,
    description: '',
    category: 'الكل',
    images: ['https://images.unsplash.com/photo-1594932224828-b4b059b6f68d?auto=format&fit=crop&w=600&q=80'],
    stock: 0,
    sizes: ['S', 'M', 'L'],
    colors: ['أسود', 'أبيض']
  });

  const [imagePreview, setImagePreview] = useState<string | null>(null);

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-20 text-center">
        <i className="fa-solid fa-lock text-6xl text-gray-200 mb-6"></i>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">منطقة محظورة</h1>
        <p className="text-gray-500">يجب تسجيل الدخول بحساب المسؤول للوصول إلى هذه الصفحة.</p>
      </div>
    );
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImagePreview(base64String);
        setNewProduct(prev => ({ ...prev, images: [base64String] }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const id = Math.random().toString(36).substr(2, 9);
    
    addProduct({ 
      ...newProduct, 
      id 
    } as Product);
    
    setShowAddModal(false);
    setNewProduct({
      name: '', price: 0, description: '', category: 'الكل', stock: 0,
      images: ['https://images.unsplash.com/photo-1594932224828-b4b059b6f68d?auto=format&fit=crop&w=600&q=80'],
      sizes: ['S', 'M', 'L'], colors: ['أسود', 'أبيض']
    });
    setImagePreview(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">لوحة تحكم المسؤول</h1>
          <p className="text-gray-500">مرحباً بك، {user.email}</p>
        </div>
        <div className="flex bg-gray-100 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('products')}
            className={`px-6 py-2 rounded-lg font-bold transition-all ${activeTab === 'products' ? 'bg-white shadow-md text-black' : 'text-gray-500 hover:text-gray-700'}`}
          >
            المنتجات
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-2 rounded-lg font-bold transition-all ${activeTab === 'orders' ? 'bg-white shadow-md text-black' : 'text-gray-500 hover:text-gray-700'}`}
          >
            الطلبات ({orders.length})
          </button>
        </div>
      </div>

      {activeTab === 'products' ? (
        <div className="space-y-6">
          <div className="flex justify-end">
            <button 
              onClick={() => setShowAddModal(true)}
              className="bg-black text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-800 flex items-center gap-2 shadow-lg hover:shadow-xl transition-all active:scale-95"
            >
              <i className="fa-solid fa-plus"></i> إضافة منتج جديد
            </button>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border overflow-hidden">
            <table className="w-full text-right">
              <thead className="bg-gray-50 border-b text-gray-500 text-sm">
                <tr>
                  <th className="px-6 py-5">المنتج</th>
                  <th className="px-6 py-5">الفئة</th>
                  <th className="px-6 py-5">السعر</th>
                  <th className="px-6 py-5">المخزون</th>
                  <th className="px-6 py-5 text-center">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 flex items-center gap-4">
                      <img src={p.images[0]} className="w-14 h-14 rounded-xl object-cover shadow-sm" />
                      <div>
                        <span className="font-bold block">{p.name}</span>
                        <span className="text-xs text-gray-400">ID: {p.id}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium">{p.category}</span>
                    </td>
                    <td className="px-6 py-4 font-bold text-indigo-600">{p.price} ر.س</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-lg text-xs font-bold ${p.stock < 10 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                        {p.stock} قطعة
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => removeProduct(p.id)}
                        className="text-gray-300 hover:text-red-500 p-2 transition-colors"
                        title="حذف المنتج"
                      >
                        <i className="fa-solid fa-trash-can"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {orders.length > 0 ? orders.map(order => (
            <div key={order.id} className="bg-white p-6 rounded-3xl border shadow-sm">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-bold text-lg text-indigo-600">{order.id}</h3>
                  <p className="text-sm text-gray-500">{new Date(order.date).toLocaleString('ar-SA')}</p>
                </div>
                <span className="bg-yellow-50 text-yellow-700 px-4 py-1 rounded-full text-xs font-bold">قيد التنفيذ</span>
              </div>
              <div className="bg-gray-50 rounded-2xl p-4 my-4 space-y-3">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">المنتجات المشمولة:</p>
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm">
                    <div className="flex gap-2 items-center">
                       <span className="w-6 h-6 bg-white border rounded-full flex items-center justify-center text-[10px] font-bold">{item.quantity}</span>
                       <span className="font-medium">{item.name}</span>
                    </div>
                    <span className="font-bold">{item.price * item.quantity} ر.س</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row justify-between items-end sm:items-center gap-4">
                <div className="text-sm bg-indigo-50 p-3 rounded-xl flex-grow sm:flex-grow-0">
                  <p className="font-medium"><i className="fa-solid fa-user text-indigo-300 ml-2"></i>{order.customerName}</p>
                  <p className="text-gray-500"><i className="fa-solid fa-envelope text-indigo-300 ml-2"></i>{order.customerEmail}</p>
                </div>
                <div className="text-left">
                   <p className="text-xs text-gray-400">الإجمالي الصافي</p>
                   <p className="text-2xl font-bold text-black">{order.total} ر.س</p>
                </div>
              </div>
            </div>
          )) : (
            <div className="text-center py-32 bg-white rounded-3xl border-2 border-dashed border-gray-100">
               <i className="fa-solid fa-box-open text-6xl text-gray-100 mb-4"></i>
               <p className="text-xl text-gray-400">لا يوجد طلبات لمعالجتها حالياً</p>
            </div>
          )}
        </div>
      )}

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div className="bg-white rounded-[2rem] w-full max-w-2xl p-8 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold">إضافة منتج إلى المتجر</h2>
              <button onClick={() => setShowAddModal(false)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 hover:text-black transition-all">
                <i className="fa-solid fa-xmark text-xl"></i>
              </button>
            </div>
            
            <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-2">اسم المنتج</label>
                <input required type="text" className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-black transition-all" 
                  placeholder="مثال: قميص أبيض كلاسيكي"
                  value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-2">صورة المنتج</label>
                <div className="flex items-center gap-4">
                  <button 
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-6 py-4 bg-gray-100 text-gray-700 rounded-2xl border-2 border-dashed border-gray-300 hover:border-black hover:bg-gray-200 transition-all flex items-center gap-2"
                  >
                    <i className="fa-solid fa-upload"></i>
                    رفع صورة من الجهاز
                  </button>
                  <input 
                    type="file" 
                    hidden 
                    ref={fileInputRef} 
                    accept="image/*" 
                    onChange={handleFileChange}
                  />
                  {imagePreview && (
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden shadow-md">
                      <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" />
                      <button 
                        type="button"
                        onClick={() => { setImagePreview(null); setNewProduct(prev => ({...prev, images: []})); }}
                        className="absolute top-0 right-0 bg-red-500 text-white p-1 rounded-bl-lg"
                      >
                        <i className="fa-solid fa-xmark text-[10px]"></i>
                      </button>
                    </div>
                  )}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">السعر (ر.س)</label>
                <input required type="number" className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-black"
                  value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})} />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">الفئة</label>
                <select className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-black"
                  value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value as Category})}>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">المخزون المتاح</label>
                <input required type="number" className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-black"
                  value={newProduct.stock} onChange={e => setNewProduct({...newProduct, stock: Number(e.target.value)})} />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-2">وصف المنتج</label>
                <textarea required className="w-full p-4 bg-gray-50 border-none rounded-2xl h-32 focus:ring-2 focus:ring-black"
                  placeholder="اكتب تفاصيل المنتج هنا..."
                  value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} />
              </div>

              <button type="submit" className="md:col-span-2 bg-black text-white py-5 rounded-2xl font-bold hover:bg-gray-800 shadow-lg transition-all active:scale-95">
                تأكيد الإضافة
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
