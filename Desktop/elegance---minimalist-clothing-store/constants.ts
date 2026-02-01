
import { Product, Category } from './types';

export const CATEGORIES: Category[] = ['الكل', 'قمصان', 'بناطيل', 'أحذية', 'إكسسوارات'];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'قميص كتان أبيض فاخر',
    price: 180,
    description: 'قميص مصنوع من الكتان الإيطالي الطبيعي 100%، يتميز بتهوية ممتازة وقصة كلاسيكية مريحة تناسب جميع الأوقات.',
    category: 'قمصان',
    images: ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80'],
    stock: 12,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['أبيض', 'كريمي'],
  },
  {
    id: '2',
    name: 'بنطال تشينو كاجوال',
    price: 240,
    description: 'بنطال تشينو بلمسة نهائية ناعمة، مرن ومريح للغاية للارتداء اليومي في المكتب أو الخارج.',
    category: 'بناطيل',
    images: ['https://images.unsplash.com/photo-1624371414361-e6e8ea02c1e2?auto=format&fit=crop&w=600&q=80'],
    stock: 18,
    sizes: ['30', '32', '34', '36'],
    colors: ['بيج', 'كحلي', 'زيتوني'],
  },
  {
    id: '3',
    name: 'حذاء لوفر جلدي',
    price: 490,
    description: 'حذاء لوفر كلاسيكي مصنوع من جلد العجل الطبيعي، نعل مبطن لراحة قصوى طوال اليوم.',
    category: 'أحذية',
    images: ['https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=600&q=80'],
    stock: 5,
    sizes: ['41', '42', '43', '44', '45'],
    colors: ['بني داكن', 'أسود'],
  },
  {
    id: '4',
    name: 'سترة صوفية ناعمة',
    price: 320,
    description: 'سترة محبوكة من الصوف الناعم، مثالية للطبقات في الأيام الباردة، تصميم عصري وأنيق.',
    category: 'قمصان',
    images: ['https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80'],
    stock: 22,
    sizes: ['M', 'L', 'XL'],
    colors: ['رمادي', 'كحلي'],
  },
  {
    id: '5',
    name: 'ساعة يد كلاسيكية',
    price: 850,
    description: 'ساعة يد بتصميم بسيط وأنيق، حزام جلدي فاخر وحركة دقيقة، قطعة لا غنى عنها لأي خزانة ملابس.',
    category: 'إكسسوارات',
    images: ['https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80'],
    stock: 7,
    sizes: ['One Size'],
    colors: ['فضي/بني', 'أسود/أسود'],
  },
  {
    id: '6',
    name: 'تيشيرت قطن عضوي',
    price: 95,
    description: 'تيشيرت أساسي مصنوع من القطن العضوي المستدام، ناعم جداً على البشرة ومتوفر بألوان متعددة.',
    category: 'قمصان',
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80'],
    stock: 45,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['أبيض', 'أسود', 'رمادي'],
  }
];
