/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shoe } from '../types';
import { Star, ShoppingBag, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, TRANSLATIONS } from '../translations';

interface ShoeCardProps {
  key?: any;
  shoe: Shoe;
  onViewDetails: (shoe: Shoe) => void;
  onAddToCart: (shoe: Shoe, size: number, color: { name: string; hex: string }) => void;
  lang: Language;
}

export default function ShoeCard({ shoe, onViewDetails, onAddToCart, lang }: ShoeCardProps) {
  const t = TRANSLATIONS[lang];

  // Format price helper
  const formatPrice = (price: number) => {
    return price.toLocaleString('uz-UZ') + " so'm";
  };

  const defaultSize = shoe.sizes[0] || 41;
  const defaultColor = shoe.colors[0] || { name: 'Klassik', hex: '#000000' };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      id={`shoe-card-${shoe.id}`}
      className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-sm border border-slate-200/80 dark:border-slate-800 hover:shadow-xl hover:border-slate-300/80 dark:hover:border-slate-700 transition-all duration-300 flex flex-col h-full"
    >
      {/* Product Image Area */}
      <div className="relative aspect-square overflow-hidden bg-slate-50 dark:bg-slate-950 group">
        {shoe.featured && (
          <span className="absolute top-4 left-4 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full z-10 shadow-sm">
            {lang === 'UZ' ? 'Yangi' : lang === 'EN' ? 'New' : 'Новинка'}
          </span>
        )}
        <span className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xs text-slate-700 dark:text-slate-200 text-xs font-semibold px-2.5 py-1 rounded-full z-10 shadow-xs border border-slate-200 dark:border-slate-800">
          {shoe.category}
        </span>
        
        <img
          src={shoe.image}
          alt={shoe.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Quick View Overlay on Desktop */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
          <button
            onClick={() => onViewDetails(shoe)}
            className="bg-white hover:bg-slate-100 text-slate-900 font-medium text-xs px-4 py-2.5 rounded-full shadow-lg flex items-center gap-1.5 transition-transform duration-300 hover:scale-105 cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            {t.viewDetails}
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="font-semibold tracking-wider uppercase text-indigo-600 dark:text-indigo-400">{shoe.brand}</span>
            <div className="flex items-center gap-0.5 text-amber-500 font-medium">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{shoe.rating}</span>
            </div>
          </div>
          
          <h3 className="font-bold text-slate-900 dark:text-white text-base line-clamp-1 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer mb-2" onClick={() => onViewDetails(shoe)}>
            {shoe.name}
          </h3>
          
          <p className="text-slate-500 dark:text-slate-400 text-xs line-clamp-2 mb-4 leading-relaxed">
            {shoe.description}
          </p>
        </div>

        <div>
          {/* Colors Preview */}
          <div className="flex items-center gap-1.5 mb-4">
            <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider">{lang === 'UZ' ? 'Ranglar:' : lang === 'EN' ? 'Colors:' : 'Цвета:'}</span>
            <div className="flex gap-1">
              {shoe.colors.map((c, i) => (
                <span
                  key={i}
                  className="w-3.5 h-3.5 rounded-full border border-slate-200 dark:border-slate-800 block shadow-xs"
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold">{t.priceLabel}</span>
              <span className="text-base font-extrabold text-slate-900 dark:text-white">{formatPrice(shoe.price)}</span>
            </div>
            
            <button
              onClick={() => onAddToCart(shoe, defaultSize, defaultColor)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded-xl transition-all duration-300 flex items-center justify-center shadow-md shadow-indigo-100 dark:shadow-none active:scale-95 cursor-pointer"
              title={t.addToCart}
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
