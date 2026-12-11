/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Shoe {
  id: string;
  name: string;
  brand: string;
  price: number; // in UZS
  rating: number;
  reviews: number;
  description: string;
  image: string;
  category: 'Yugurish' | 'Basketbol' | 'Futbol' | 'Kundalik';
  sizes: number[];
  colors: { name: string; hex: string }[];
  stock: number;
  featured?: boolean;
}

export interface CartItem {
  id: string; // unique cart item id (shoeId + size + color)
  shoe: Shoe;
  selectedSize: number;
  selectedColor: { name: string; hex: string };
  quantity: number;
}

export interface Order {
  id: string;
  items: {
    shoeId: string;
    name: string;
    brand: string;
    price: number;
    image: string;
    selectedSize: number;
    selectedColor: string;
    quantity: number;
  }[];
  totalPrice: number;
  fullName: string;
  phone: string;
  address: string;
  paymentMethod: 'card' | 'cash';
  cardNumber?: string;
  status: 'Kutilmoqda' | 'Yetkazilmoqda' | 'Taqdim etildi' | 'Bekor qilindi';
  date: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  recommendedShoeId?: string;
}

export const SHOES_DATA: Shoe[] = [
  {
    id: 'shoe-1',
    name: 'Air Zoom Pegasus 40',
    brand: 'Nike',
    price: 1450000,
    rating: 4.8,
    reviews: 124,
    description: 'Yugurish va jismoniy mashg\'ulotlar uchun mo\'ljallangan eng mashhur krossovka. Yengil va mustahkam amortizatsiya tizimi har bir qadamingizga energiya bag\'ishlaydi. Nafas oladigan to\'rsimon ustki qismi oyoqni salqin va qulay saqlaydi.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600',
    category: 'Yugurish',
    sizes: [39, 40, 41, 42, 43, 44],
    colors: [
      { name: 'Olovli qizil', hex: '#ef4444' },
      { name: 'To\'q ko\'k', hex: '#1e3a8a' },
      { name: 'Klassik qora', hex: '#111827' }
    ],
    stock: 12,
    featured: true
  },
  {
    id: 'shoe-2',
    name: 'Ultraboost Light 23',
    brand: 'Adidas',
    price: 1850000,
    rating: 4.9,
    reviews: 98,
    description: 'Adidas tarixidagi eng yengil Ultraboost krossovkasi. Boost kapsulalari maksimal darajada energiyani qaytaradi. Primeknit ustki matosi oyoq shaklini mukammal takrorlaydi va atrof-muhitni muhofaza qilish uchun okean plastiklaridan tayyorlangan.',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=600',
    category: 'Yugurish',
    sizes: [40, 41, 42, 43, 44, 45],
    colors: [
      { name: 'Yorqin pushti-binafsha', hex: '#d946ef' },
      { name: 'Toza oq', hex: '#f9fafb' },
      { name: 'Tungi qora', hex: '#1f2937' }
    ],
    stock: 8,
    featured: true
  },
  {
    id: 'shoe-3',
    name: 'LeBron XX Trinity',
    brand: 'Nike',
    price: 2100000,
    rating: 4.7,
    reviews: 86,
    description: 'Lebron Jeymsning yubiley 20-avlod basketbol poyabzali. Maydonda chaqqon harakat qilish uchun ultra-past profilga ega. Cushlon tagligi va Zoom Air yostiqchalari baland sakrash va yumshoq qo\'nishni ta\'minlaydi.',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=600',
    category: 'Basketbol',
    sizes: [41, 42, 43, 44, 45, 46],
    colors: [
      { name: 'Neon yashil', hex: '#22c55e' },
      { name: 'Qizil-qora', hex: '#991b1b' }
    ],
    stock: 5,
    featured: true
  },
  {
    id: 'shoe-4',
    name: 'Suede Classic XXI',
    brand: 'Puma',
    price: 950000,
    rating: 4.6,
    reviews: 145,
    description: 'Har qanday kundalik kiyimga mos keladigan retro uslubdagi afsonaviy krossovka. Haqiqiy zamsh charmdan ishlangan ustki qismi va qulay rezina tagligi uni juda chidamli va qulay qiladi.',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=600',
    category: 'Kundalik',
    sizes: [38, 39, 40, 41, 42, 43],
    colors: [
      { name: 'Sariq-oq', hex: '#eab308' },
      { name: 'Klassik qora', hex: '#111827' },
      { name: 'To\'q yashil', hex: '#15803d' }
    ],
    stock: 15
  },
  {
    id: 'shoe-5',
    name: 'Mercurial Zoom Superfly 9',
    brand: 'Nike',
    price: 1950000,
    rating: 4.9,
    reviews: 74,
    description: 'Futbol maydonida maksimal tezlikka erishish uchun maxsus ishlab chiqilgan butsa. Zoom Air yostiqchasi maydonda bahorgi effekt beradi. Flyknit yoqasi to\'piqni xavfsiz va qulay ushlab turadi.',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=600',
    category: 'Futbol',
    sizes: [39, 40, 41, 42, 43, 44],
    colors: [
      { name: 'Kumush-to\'q qizil', hex: '#be123c' },
      { name: 'Yorqin sariq', hex: '#facc15' }
    ],
    stock: 6,
    featured: true
  },
  {
    id: 'shoe-6',
    name: 'Predator Accuracy.1 FG',
    brand: 'Adidas',
    price: 1750000,
    rating: 4.8,
    reviews: 53,
    description: 'Mukammal to\'p nazorati va aniq zarbalar berish uchun Adidas Predator butsasi. Ustki qismidagi High Definition Grip rezina elementlari to\'p bilan eng yaxshi aloqani kafolatlaydi.',
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=600',
    category: 'Futbol',
    sizes: [40, 41, 42, 43, 44, 45],
    colors: [
      { name: 'Oq-qizil', hex: '#fca5a5' },
      { name: 'Qora-ko\'k', hex: '#0f172a' }
    ],
    stock: 9
  },
  {
    id: 'shoe-7',
    name: 'Classic Leather Vector',
    brand: 'Reebok',
    price: 1100000,
    rating: 4.5,
    reviews: 112,
    description: 'Reebok brendining eng mashhur krossovka modeli. Yumshoq tabiiy charmdan tikilgan bo\'lib, uzoq vaqt davomida qulay yurishni ta\'minlaydi. Retro va zamonaviy uslublarning uyg\'unligi.',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=600',
    category: 'Kundalik',
    sizes: [39, 40, 41, 42, 43, 44],
    colors: [
      { name: 'Jigarrang-oq', hex: '#b45309' },
      { name: 'Klassik oq', hex: '#ffffff' }
    ],
    stock: 11
  },
  {
    id: 'shoe-8',
    name: 'Curry Flow 10',
    brand: 'Under Armour',
    price: 1980000,
    rating: 4.8,
    reviews: 67,
    description: 'Stiven Karrining 10-yubiley basketbol modeli. UA Flow amortizatsiya tizimi krossovkani ancha yengillashtiradi va maydon bilan ajoyib tishlashishni ta\'minlaydi. Hech qanday rezina tagliksiz, to\'liq ko\'pikli texnologiya.',
    image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&q=80&w=600',
    category: 'Basketbol',
    sizes: [40, 41, 42, 43, 44, 45, 46],
    colors: [
      { name: 'To\'q ko\'k-sariq', hex: '#1d4ed8' },
      { name: 'Tungi to\'q', hex: '#020617' }
    ],
    stock: 7
  }
];
