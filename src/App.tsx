/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import {
  SHOES_DATA,
  Shoe,
  CartItem,
  Order
} from './types';
import ShoeCard from './components/ShoeCard';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderHistoryModal from './components/OrderHistoryModal';
import AIChatBot from './components/AIChatBot';
import {
  Search,
  ShoppingBag,
  History,
  TrendingUp,
  Award,
  Truck,
  RotateCcw,
  Star,
  Plus,
  Minus,
  X,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Sun,
  Moon,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, TRANSLATIONS, getLocalizedShoe } from './translations';

export default function App() {
  // Active Language
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('sport_shoes_lang');
    return (saved as Language) || 'UZ';
  });

  // Dark/Light Mode state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('sport_shoes_dark_mode');
    return saved === 'true';
  });

  // App Products
  const [shoes, setShoes] = useState<Shoe[]>(SHOES_DATA);
  
  // Filtering & Searching
  const [selectedCategory, setSelectedCategory] = useState<string>('Barchasi');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart & Orders State (Persisted in Local Storage)
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('sport_shoes_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('sport_shoes_orders');
    return saved ? JSON.parse(saved) : [];
  });

  // UI Control states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState(false);
  const [selectedShoe, setSelectedShoe] = useState<Shoe | null>(null);

  // Active Size & Color selection for Details modal
  const [selectedSize, setSelectedSize] = useState<number>(41);
  const [selectedColor, setSelectedColor] = useState<{ name: string; hex: string }>({ name: '', hex: '' });

  // Add to cart notification popup
  const [showNotification, setShowNotification] = useState<string | null>(null);

  // Synchronize language with LocalStorage
  useEffect(() => {
    localStorage.setItem('sport_shoes_lang', lang);
  }, [lang]);

  // Synchronize theme with LocalStorage and DOM
  useEffect(() => {
    localStorage.setItem('sport_shoes_dark_mode', String(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Synchronize cart with LocalStorage
  useEffect(() => {
    localStorage.setItem('sport_shoes_cart', JSON.stringify(cart));
  }, [cart]);

  // Synchronize orders with LocalStorage
  useEffect(() => {
    localStorage.setItem('sport_shoes_orders', JSON.stringify(orders));
  }, [orders]);

  // Load backend database products/orders
  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setShoes(data))
      .catch(err => console.log('Products API failed, falling back to local database.'));

    fetch('/api/orders')
      .then(res => res.json())
      .then(data => {
        if (data.length > 0 && orders.length === 0) {
          setOrders(data);
        }
      })
      .catch(err => console.log('Orders API failed, falling back to LocalStorage.'));
  }, []);

  const t = TRANSLATIONS[lang];

  // Map category code to translation set
  const getCategoryTranslation = (cat: string) => {
    switch (cat) {
      case 'Barchasi': return t.allCategories;
      case 'Yugurish': return t.runningCat;
      case 'Basketbol': return t.basketballCat;
      case 'Futbol': return t.footballCat;
      case 'Kundalik': return t.lifestyleCat;
      default: return cat;
    }
  };

  // Localized shoes database representation
  const localizedShoes = shoes.map(shoe => getLocalizedShoe(shoe, lang));

  // Filtered shoes list
  const filteredShoes = localizedShoes.filter(shoe => {
    // Keep internal matching consistent
    const rawShoe = shoes.find(s => s.id === shoe.id);
    if (!rawShoe) return false;

    const matchesCategory = selectedCategory === 'Barchasi' || rawShoe.category === selectedCategory;
    const matchesSearch = shoe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          shoe.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          shoe.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Cart management helpers
  const handleAddToCart = (shoe: Shoe, size: number, color: { name: string; hex: string }) => {
    const cartItemId = `${shoe.id}-${size}-${color.hex}`;
    
    setCart(prevCart => {
      const existingIdx = prevCart.findIndex(item => item.id === cartItemId);
      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += 1;
        return updated;
      } else {
        return [...prevCart, {
          id: cartItemId,
          shoe,
          selectedSize: size,
          selectedColor: color,
          quantity: 1
        }];
      }
    });

    // Localized Notification Text
    const addedMsg = lang === 'UZ' 
      ? `${shoe.name} savatingizga qo'shildi!` 
      : lang === 'EN' 
        ? `${shoe.name} added to cart!` 
        : `${shoe.name} добавлено в корзину!`;

    // Show beautiful toast notification
    setShowNotification(addedMsg);
    setTimeout(() => setShowNotification(null), 3000);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const handleRemoveItem = (id: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  // Order placing callbacks
  const handleOrderSuccess = (newOrder: Order) => {
    setOrders(prev => [newOrder, ...prev]);
    setCart([]); // Clear cart
  };

  // View details trigger
  const handleViewDetails = (shoe: Shoe) => {
    const localized = getLocalizedShoe(shoe, lang);
    setSelectedShoe(localized);
    setSelectedSize(localized.sizes[0] || 41);
    setSelectedColor(localized.colors[0] || { name: 'Klassik', hex: '#000000' });
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('uz-UZ') + " so'm";
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col font-sans selection:bg-indigo-600 selection:text-white antialiased transition-colors duration-200">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -50, x: '-50%' }}
            className="fixed top-24 left-1/2 -translate-x-1/2 bg-slate-900/95 dark:bg-slate-950 backdrop-blur-xs text-white text-xs font-bold px-6 py-3.5 rounded-full z-50 flex items-center gap-2.5 shadow-xl border border-slate-800"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>{showNotification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER / NAVIGATION */}
      <header className="sticky top-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md z-40 border-b border-slate-200/80 dark:border-slate-800/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 bg-indigo-600 dark:bg-indigo-500 rounded-lg flex items-center justify-center text-white shadow-md shadow-indigo-150 dark:shadow-none">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            </div>
            <div>
              <h1 className="font-extrabold text-slate-900 dark:text-white text-xl tracking-tight leading-none">{t.brandName}</h1>
              <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-extrabold uppercase tracking-widest block mt-0.5">{t.sleekEdition}</span>
            </div>
          </div>

          {/* Nav Links (from Sleek Interface design) */}
          <div className="hidden lg:flex items-center gap-8 font-semibold text-sm text-slate-600 dark:text-slate-300">
            <button
              onClick={() => { setSelectedCategory('Barchasi'); setSearchQuery(''); }}
              className={`transition-all duration-200 pb-1 cursor-pointer ${selectedCategory === 'Barchasi' && !searchQuery ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 font-bold' : 'hover:text-indigo-600 dark:hover:text-indigo-400'}`}
            >
              {t.catalog}
            </button>
            <button
              onClick={() => { setSelectedCategory('Yugurish'); }}
              className={`transition-all duration-200 pb-1 cursor-pointer ${selectedCategory === 'Yugurish' ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 font-bold' : 'hover:text-indigo-600 dark:hover:text-indigo-400'}`}
            >
              {t.newArrivals}
            </button>
            <button
              onClick={() => { setSearchQuery('Zoom'); }}
              className={`transition-all duration-200 pb-1 cursor-pointer ${searchQuery === 'Zoom' ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 font-bold' : 'hover:text-indigo-600 dark:hover:text-indigo-400'}`}
            >
              {t.discounts}
            </button>
            <button
              onClick={() => { setSelectedCategory('Kundalik'); }}
              className={`transition-all duration-200 pb-1 cursor-pointer ${selectedCategory === 'Kundalik' ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 font-bold' : 'hover:text-indigo-600 dark:hover:text-indigo-400'}`}
            >
              {t.brands}
            </button>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 max-w-xs xl:max-w-md w-full transition-all focus-within:border-indigo-500 focus-within:bg-white dark:focus-within:bg-slate-950 focus-within:ring-1 focus-within:ring-indigo-100 dark:focus-within:ring-none">
            <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="ml-2.5 w-full bg-transparent text-xs outline-hidden font-medium text-slate-700 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Controls / Lang / Theme */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Language dropdown */}
            <div className="relative group">
              <button className="p-2 sm:p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-350 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-100 dark:hover:border-slate-750 transition-all flex items-center gap-1 cursor-pointer">
                <Globe className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                <span className="text-xs font-black tracking-wider uppercase">{lang}</span>
              </button>
              <div className="absolute right-0 mt-1.5 w-28 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                {(['UZ', 'EN', 'RU'] as Language[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={`w-full text-left px-4 py-2.5 text-xs font-bold first:rounded-t-xl last:rounded-b-xl hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer ${lang === l ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50/20 dark:bg-indigo-950/20' : 'text-slate-700 dark:text-slate-300'}`}
                  >
                    {l === 'UZ' ? "O'zbekcha" : l === 'EN' ? 'English' : 'Русский'}
                  </button>
                ))}
              </div>
            </div>

            {/* Dark Mode toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 sm:p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-350 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-100 dark:hover:border-slate-750 transition-all cursor-pointer active:scale-95"
              title={darkMode ? 'Light Mode' : 'Dark Mode'}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-slate-500 dark:text-slate-400" />}
            </button>

            {/* Orders History button */}
            <button
              onClick={() => setIsOrderHistoryOpen(true)}
              className="p-2 sm:p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-350 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-100 dark:hover:border-slate-750 transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
              title={t.myOrders}
            >
              <History className="w-4 h-4" />
              <span className="text-xs font-bold hidden sm:inline">{t.myOrders}</span>
              {orders.length > 0 && (
                <span className="w-1.5 h-1.5 bg-indigo-600 dark:bg-indigo-400 rounded-full inline-block" />
              )}
            </button>

            {/* Cart drawer button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2 sm:p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white transition-all flex items-center gap-1.5 cursor-pointer relative shadow-md shadow-indigo-100 dark:shadow-none active:scale-95"
              title={t.cart}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-bold hidden sm:inline">{t.cart}</span>
              <span className="bg-white dark:bg-slate-950 text-indigo-700 dark:text-indigo-400 text-[10px] font-black px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                {cart.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden border-t border-slate-100 dark:border-slate-800 p-4 bg-white dark:bg-slate-900">
          <div className="flex items-center bg-slate-50 dark:bg-slate-955 border border-slate-200/80 dark:border-slate-800 rounded-xl px-3 py-2">
            <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="ml-2 w-full bg-transparent text-xs outline-hidden text-slate-700 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="text-slate-400 dark:text-slate-350 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white py-12 md:py-20 relative overflow-hidden">
        {/* Decorative Grid and Ambient Lights */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35" />
        <div className="absolute right-0 top-0 w-[450px] h-[450px] bg-indigo-500/10 rounded-full blur-3xl -translate-y-12" />
        <div className="absolute left-10 bottom-0 w-[350px] h-[350px] bg-red-500/5 rounded-full blur-3xl translate-y-12" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 bg-indigo-500/15 text-indigo-400 border border-indigo-500/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              <TrendingUp className="w-3.5 h-3.5" />
              {t.heroBadge}
            </span>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight max-w-2xl mx-auto lg:mx-0">
              {t.heroTitle} <span className="text-indigo-400">{t.heroTitleAccent}</span>
            </h2>
            
            <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
              {t.heroDesc}
            </p>

            {/* Quick trust highlights */}
            <div className="grid grid-cols-3 gap-3 pt-4 max-w-lg mx-auto lg:mx-0 text-left">
              <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex flex-col justify-between">
                <Award className="w-5 h-5 text-indigo-400 mb-1" />
                <div>
                  <span className="text-xs font-bold block">{t.originalLabel}</span>
                  <span className="text-[10px] text-slate-400">{t.originalSub}</span>
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex flex-col justify-between">
                <Truck className="w-5 h-5 text-indigo-400 mb-1" />
                <div>
                  <span className="text-xs font-bold block">{t.freeDeliveryLabel}</span>
                  <span className="text-[10px] text-slate-400">{t.freeDeliverySub}</span>
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex flex-col justify-between">
                <RotateCcw className="w-5 h-5 text-indigo-400 mb-1" />
                <div>
                  <span className="text-xs font-bold block">{t.exchangeLabel}</span>
                  <span className="text-[10px] text-slate-400">{t.exchangeSub}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Banner Image Box */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <motion.div
              initial={{ rotate: -5, y: 15 }}
              animate={{ rotate: 12, y: 0 }}
              transition={{ repeat: Infinity, repeatType: 'reverse', duration: 3.5, ease: 'easeInOut' }}
              className="relative w-full max-w-[340px] aspect-square flex items-center justify-center"
            >
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600"
                alt="Air Zoom Hero"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain drop-shadow-[0_25px_25px_rgba(99,102,241,0.5)] -scale-x-100"
              />
            </motion.div>
          </div>

        </div>
      </section>

      {/* SHOPPING SECTION */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1" id="catalog-section">
        
        {/* Category Filters row (Adaptive header) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-slate-800 pb-5 mb-8">
          <div className="space-y-1">
            <h3 className="font-extrabold text-slate-900 dark:text-white text-xl tracking-tight">{t.catalogTitle}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{t.catalogSub}</p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 lg:hidden">
            {['Barchasi', 'Yugurish', 'Basketbol', 'Futbol', 'Kundalik'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 dark:bg-indigo-500 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-850'
                }`}
              >
                {getCategoryTranslation(cat)}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Responsive Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sidebar - visible on lg screens */}
          <aside className="hidden lg:block lg:col-span-3 space-y-8 bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-850 shadow-xs text-slate-800 dark:text-slate-100">
            
            {/* Categories */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-widest">{t.categoriesLabel}</h4>
              <div className="flex flex-col gap-3">
                {['Barchasi', 'Yugurish', 'Basketbol', 'Futbol', 'Kundalik'].map((cat) => (
                  <label key={cat} className="flex items-center gap-3 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer select-none">
                    <input
                      type="radio"
                      name="sidebar-category"
                      checked={selectedCategory === cat}
                      onChange={() => setSelectedCategory(cat)}
                      className="accent-indigo-600 dark:accent-indigo-500 w-4 h-4"
                    />
                    <span className={selectedCategory === cat ? 'text-indigo-600 dark:text-indigo-400 font-bold' : ''}>
                      {getCategoryTranslation(cat)}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Orders History Quick-Widget */}
            <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-850">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-widest">{t.orderHistoryLabel}</h4>
                <button onClick={() => setIsOrderHistoryOpen(true)} className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold hover:underline cursor-pointer">{t.allLabel}</button>
              </div>
              
              <div className="space-y-3">
                {orders.length === 0 ? (
                  <>
                    <div className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/40 text-xs">
                      <div className="font-bold text-slate-700 dark:text-slate-300">#ORD-9021</div>
                      <div className="text-slate-500 dark:text-slate-400">Nike VaporFly Next% 2</div>
                      <div className="mt-1.5 text-green-600 dark:text-green-400 font-semibold flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        {lang === 'UZ' ? 'Yetkazildi' : lang === 'EN' ? 'Delivered' : 'Доставлено'}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/40 text-xs">
                      <div className="font-bold text-slate-700 dark:text-slate-300">#ORD-8842</div>
                      <div className="text-slate-500 dark:text-slate-400">Adidas Ultraboost</div>
                      <div className="mt-1.5 text-amber-500 dark:text-amber-400 font-semibold flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        {lang === 'UZ' ? 'Yo\'lda' : lang === 'EN' ? 'On Way' : 'В пути'}
                      </div>
                    </div>
                  </>
                ) : (
                  orders.slice(0, 2).map((order) => (
                    <div key={order.id} className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/40 text-xs">
                      <div className="font-bold text-slate-700 dark:text-slate-300">#ORD-{order.id.slice(0, 6).toUpperCase()}</div>
                      <div className="text-slate-500 dark:text-slate-400 truncate">{order.items[0]?.name} {order.items.length > 1 ? `+${order.items.length - 1}` : ''}</div>
                      <div className="mt-1.5 text-indigo-600 dark:text-indigo-400 font-semibold flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                        {lang === 'UZ' ? 'Tayyorlanmoqda' : lang === 'EN' ? 'Processing' : 'Готовится'}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </aside>

          {/* Shoes Catalog Grid area */}
          <div className="lg:col-span-9">
            {filteredShoes.length === 0 ? (
              <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-16 px-4 text-center max-w-md mx-auto space-y-3 shadow-xs">
                <div className="w-12 h-12 bg-slate-100 dark:bg-slate-900 text-slate-400 dark:text-slate-500 rounded-full flex items-center justify-center mx-auto">
                  <Search className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-slate-800 dark:text-white text-base">{t.emptySearch}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {t.emptySearchDesc}
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('Barchasi');
                  }}
                  className="bg-indigo-100 dark:bg-slate-900 hover:bg-indigo-200 dark:hover:bg-slate-800 text-indigo-700 dark:text-indigo-400 font-bold text-xs px-4 py-2 rounded-xl transition-all cursor-pointer"
                >
                  {t.backToCatalog}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
                {filteredShoes.map((shoe) => (
                  <ShoeCard
                    key={shoe.id}
                    shoe={shoe}
                    onViewDetails={handleViewDetails}
                    onAddToCart={handleAddToCart}
                    lang={lang}
                  />
                ))}
              </div>
            )}
          </div>

        </div>

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 dark:bg-slate-950 text-white mt-16 border-t border-slate-800 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 dark:bg-indigo-500 rounded-lg flex items-center justify-center text-white font-black text-sm">
                SP
              </div>
              <span className="font-black tracking-wider uppercase text-sm">{t.brandName}</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              {t.footerDesc}
            </p>
          </div>

          <div>
            <h4 className="font-bold text-sm tracking-wider uppercase mb-4 text-indigo-400">{t.categoriesFooter}</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><button onClick={() => { setSelectedCategory('Yugurish'); window.scrollTo({top: 500, behavior: 'smooth'}); }} className="hover:text-white transition-colors cursor-pointer">{t.runningShoes}</button></li>
              <li><button onClick={() => { setSelectedCategory('Basketbol'); window.scrollTo({top: 500, behavior: 'smooth'}); }} className="hover:text-white transition-colors cursor-pointer">{t.basketballShoes}</button></li>
              <li><button onClick={() => { setSelectedCategory('Futbol'); window.scrollTo({top: 500, behavior: 'smooth'}); }} className="hover:text-white transition-colors cursor-pointer">{t.footballShoes}</button></li>
              <li><button onClick={() => { setSelectedCategory('Kundalik'); window.scrollTo({top: 500, behavior: 'smooth'}); }} className="hover:text-white transition-colors cursor-pointer">{t.lifestyleShoes}</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm tracking-wider uppercase mb-4 text-indigo-400">{t.contactFooter}</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>{lang === 'UZ' ? 'Telefon' : lang === 'EN' ? 'Phone' : 'Телефон'}: +998 71 123-4567</li>
              <li>{lang === 'UZ' ? 'Ish vaqti' : lang === 'EN' ? 'Hours' : 'Часы работы'}: 24/7 ({lang === 'UZ' ? 'AI maslahatchi' : lang === 'EN' ? 'AI assistant' : 'ИИ Помощник'})</li>
              <li>{lang === 'UZ' ? 'Manzil: Toshkent shahar, Chilonzor tumani, Bunyodkor ko\'chasi 15-uy' : lang === 'EN' ? 'Address: 15 Bunyodkor Ave, Tashkent, Uzbekistan' : 'Адрес: Ташкент, пр. Бунёдкор, 15'}</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm tracking-wider uppercase mb-4 text-indigo-400">{t.paymentFooter}</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t.paymentFooterDesc}
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-t border-slate-800 dark:border-slate-900 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>&copy; {new Date().getFullYear()} {t.brandName}. {t.rightsReserved}</span>
          <span className="flex items-center gap-1">
            {t.stayInTouch} <ExternalLink className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Sleek Interface Sub-footer (Stats) */}
        <div className="bg-indigo-950 flex flex-col md:flex-row items-center justify-between px-8 py-4 md:py-3 text-white text-[10px] uppercase font-bold tracking-[0.2em] border-t border-indigo-900 gap-2">
          <div>{lang === 'UZ' ? 'O\'zbekiston bo\'ylab yetkazib berish 24/7' : lang === 'EN' ? 'Delivery across Uzbekistan 24/7' : 'Доставка по всему Узбекистану 24/7'}</div>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-center">
            <span>{lang === 'UZ' ? 'Qo\'llab-quvvatlash' : lang === 'EN' ? 'Support' : 'Поддержка'}: +998 (71) 200 00 00</span>
            <span>{lang === 'UZ' ? 'Toshkent, O\'zbekiston' : lang === 'EN' ? 'Tashkent, Uzbekistan' : 'Ташкент, Узбекистан'}</span>
          </div>
        </div>
      </footer>

      {/* ACTIVE SIDEBARS & OVERLAYS */}
      
      {/* 1. Detail Modal Overlay */}
      <AnimatePresence>
        {selectedShoe && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedShoe(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white dark:bg-slate-900 w-full max-w-3xl rounded-2xl shadow-2xl flex flex-col md:flex-row max-h-[90vh] overflow-hidden border border-slate-100 dark:border-slate-800 z-10 text-slate-800 dark:text-slate-100"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedShoe(null)}
                className="absolute top-4 right-4 z-20 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-350 hover:text-slate-900 dark:hover:text-white p-2 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Column: Huge Image */}
              <div className="md:w-1/2 aspect-square md:aspect-auto bg-slate-50 dark:bg-slate-950 relative border-r border-slate-100 dark:border-slate-800 flex items-center justify-center p-6">
                <img
                  src={selectedShoe.image}
                  alt={selectedShoe.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>

              {/* Right Column: Full specifications */}
              <div className="md:w-1/2 p-6 md:p-8 overflow-y-auto flex flex-col justify-between max-h-[45vh] md:max-h-none">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500 mb-2">
                    <span className="font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">{selectedShoe.brand}</span>
                    <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2.5 py-0.5 rounded-full font-bold">
                      {selectedShoe.category}
                    </span>
                  </div>

                  <h3 className="font-black text-slate-900 dark:text-white text-xl md:text-2xl mb-2 leading-tight">
                    {selectedShoe.name}
                  </h3>

                  <div className="flex items-center gap-1 text-amber-500 font-bold text-sm mb-4">
                    <Star className="w-4 h-4 fill-current" />
                    <span>{selectedShoe.rating}</span>
                    <span className="text-xs text-slate-400 dark:text-slate-500 font-normal">({selectedShoe.reviews} {t.reviewsCount})</span>
                  </div>

                  <p className="text-slate-600 dark:text-slate-400 text-xs md:text-sm leading-relaxed mb-6">
                    {selectedShoe.description}
                  </p>

                  {/* Size grid */}
                  <div className="space-y-2 mb-4">
                    <span className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider block">{t.sizeSelect}</span>
                    <div className="grid grid-cols-6 gap-2">
                      {selectedShoe.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            selectedSize === size
                              ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 shadow-xs'
                              : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Color selector */}
                  <div className="space-y-2 mb-6">
                    <span className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider block">
                      {t.colorSelect} <span className="text-indigo-600 dark:text-indigo-400 font-medium text-xs font-sans">({selectedColor.name})</span>
                    </span>
                    <div className="flex gap-2">
                      {selectedShoe.colors.map((color, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedColor(color)}
                          className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                            selectedColor.hex === color.hex
                              ? 'ring-2 ring-indigo-600 dark:ring-indigo-400 ring-offset-2 dark:ring-offset-slate-900'
                              : 'hover:scale-105'
                          }`}
                          style={{ backgroundColor: color.hex }}
                          title={color.name}
                        >
                          {selectedColor.hex === color.hex && (
                            <span className="w-1.5 h-1.5 rounded-full bg-white block mix-blend-difference" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-wider">{t.priceLabel}</span>
                    <span className="text-lg md:text-xl font-extrabold text-slate-900 dark:text-white">{formatPrice(selectedShoe.price)}</span>
                  </div>

                  <button
                    onClick={() => {
                      // Grab original unlocalized shoe to keep matching database structures
                      const original = SHOES_DATA.find(s => s.id === selectedShoe.id);
                      if (original) {
                        handleAddToCart(original, selectedSize, selectedColor);
                      }
                      setSelectedShoe(null);
                    }}
                    className="flex-1 max-w-[200px] bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-100 dark:shadow-none transition-all duration-300 cursor-pointer active:scale-95"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>{t.addToCart}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. Cart Drawer panel */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        lang={lang}
      />

      {/* 3. Checkout Modal form */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cart}
        onOrderSuccess={handleOrderSuccess}
        lang={lang}
      />

      {/* 4. Order History tracking panel */}
      <OrderHistoryModal
        isOpen={isOrderHistoryOpen}
        onClose={() => setIsOrderHistoryOpen(false)}
        orders={orders}
        lang={lang}
      />

      {/* 5. AI Assistant chatbot widget */}
      <AIChatBot onViewShoe={handleViewDetails} lang={lang} />

    </div>
  );
}
