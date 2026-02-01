
export type Category = 'الكل' | 'قمصان' | 'بناطيل' | 'أحذية' | 'إكسسوارات';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: Category;
  images: string[];
  stock: number;
  sizes: string[];
  colors: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'completed' | 'cancelled';
  date: string;
  customerName: string;
  customerEmail: string;
}

export interface User {
  id: string;
  email: string;
  role: 'user' | 'admin';
}
