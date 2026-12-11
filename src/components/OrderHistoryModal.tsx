/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Order } from '../types';
import { X, Calendar, MapPin, Phone, CreditCard, ChevronDown, ChevronUp, Package, Clock, CheckCircle, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Language, TRANSLATIONS } from '../translations';

interface OrderHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  lang: Language;
}

export default function OrderHistoryModal({ isOpen, onClose, orders, lang }: OrderHistoryModalProps) {
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const t = TRANSLATIONS[lang];

  const formatPrice = (price: number) => {
    return price.toLocaleString('uz-UZ') + " so'm";
  };

  const toggleOrder = (orderId: string) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'Kutilmoqda':
        return (
          <span className="flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950 border border-amber-100 dark:border-amber-900 px-3 py-1 rounded-full">
            <Clock className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" />
            {lang === 'UZ' ? 'Kutilmoqda' : lang === 'EN' ? 'Pending' : 'В ожидании'}
          </span>
        );
      case 'Yetkazilmoqda':
        return (
          <span className="flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950 border border-blue-100 dark:border-blue-900 px-3 py-1 rounded-full animate-pulse">
            <Package className="w-3.5 h-3.5 text-blue-500" />
            {lang === 'UZ' ? 'Yo\'lda (Yetkazilmoqda)' : lang === 'EN' ? 'Shipped (On Way)' : 'Доставляется'}
          </span>
        );
      case 'Taqdim etildi':
        return (
          <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950 border border-emerald-100 dark:border-emerald-900 px-3 py-1 rounded-full">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
            {lang === 'UZ' ? 'Topshirildi' : lang === 'EN' ? 'Delivered' : 'Доставлено'}
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-900 px-3 py-1 rounded-full">
            <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
            {lang === 'UZ' ? 'Bekor qilingan' : lang === 'EN' ? 'Cancelled' : 'Отменено'}
          </span>
        );
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 25 }}
            className="relative bg-white dark:bg-slate-900 w-full max-w-3xl rounded-2xl shadow-2xl flex flex-col max-h-[85vh] overflow-hidden border border-slate-100 dark:border-slate-800 z-10 text-slate-800 dark:text-slate-100"
          >
            {/* Header */}
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950/50">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <h2 className="font-bold text-lg text-slate-900 dark:text-white">{t.orderHistoryTitle}</h2>
              </div>
              <button
                onClick={onClose}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1.5 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-4">
              {orders.length === 0 ? (
                <div className="text-center py-16 px-4 space-y-4">
                  <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 rounded-full flex items-center justify-center mx-auto">
                    <Package className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 dark:text-slate-200 text-lg">{t.noOrdersYet}</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 max-w-sm mx-auto">
                      {t.noOrdersYetDesc}
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-6 py-3 rounded-xl transition-all shadow-md cursor-pointer"
                  >
                    {t.backToCatalog}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => {
                    const isExpanded = expandedOrderId === order.id;
                    return (
                      <div
                        key={order.id}
                        className="bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-850 rounded-xl overflow-hidden hover:border-slate-300 dark:hover:border-slate-700 transition-all shadow-xs"
                      >
                        {/* Summary Row */}
                        <div
                          onClick={() => toggleOrder(order.id)}
                          className="p-4 md:p-5 flex flex-wrap items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/60 dark:hover:bg-slate-900/40 transition-colors select-none"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center font-bold text-sm">
                              ID
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-black text-slate-900 dark:text-white text-sm md:text-base">{order.id}</span>
                                <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">({order.items.length} {lang === 'UZ' ? 'mahsulot' : lang === 'EN' ? 'items' : 'товаров'})</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">
                                <Calendar className="w-3.5 h-3.5" />
                                <span>{order.date}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 ml-auto sm:ml-0">
                            <div className="text-right">
                              <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold block">{lang === 'UZ' ? 'Jami' : lang === 'EN' ? 'Total' : 'Итого'}</span>
                              <span className="font-black text-indigo-600 dark:text-indigo-400 text-base md:text-lg">{formatPrice(order.totalPrice)}</span>
                            </div>
                            <div className="shrink-0 flex items-center gap-2">
                              {getStatusBadge(order.status)}
                              {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                            </div>
                          </div>
                        </div>

                        {/* Expandable details */}
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: 'auto' }}
                              exit={{ height: 0 }}
                              className="overflow-hidden bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800"
                            >
                              <div className="p-5 space-y-5">
                                {/* Order Items */}
                                <div className="space-y-3">
                                  <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{t.purchasedShoes}</h4>
                                  <div className="space-y-2">
                                    {order.items.map((item, idx) => (
                                      <div
                                        key={idx}
                                        className="bg-white dark:bg-slate-955 border border-slate-150 dark:border-slate-800 p-3 rounded-lg flex gap-3 items-center"
                                      >
                                        <img
                                          src={item.image}
                                          alt={item.name}
                                          referrerPolicy="no-referrer"
                                          className="w-12 h-12 rounded object-cover border border-slate-100 dark:border-slate-800 shrink-0"
                                        />
                                        <div className="flex-1 min-w-0">
                                          <div className="flex justify-between items-start">
                                            <span className="font-bold text-sm text-slate-900 dark:text-white truncate block">
                                              {item.name}
                                            </span>
                                            <span className="font-extrabold text-sm text-slate-800 dark:text-slate-250 shrink-0">
                                              {formatPrice(item.price * item.quantity)}
                                            </span>
                                          </div>
                                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 dark:text-slate-500 mt-1 font-semibold">
                                            <span>{lang === 'UZ' ? 'Brend' : lang === 'EN' ? 'Brand' : 'Бренд'}: {item.brand}</span>
                                            <span>{lang === 'UZ' ? 'O\'lcham' : lang === 'EN' ? 'Size' : 'Размер'}: {item.selectedSize}</span>
                                            <span>{lang === 'UZ' ? 'Rang' : lang === 'EN' ? 'Color' : 'Цвет'}: {item.selectedColor}</span>
                                            <span className="text-slate-600 dark:text-slate-350">{lang === 'UZ' ? 'Soni' : lang === 'EN' ? 'Quantity' : 'Кол-во'}: {item.quantity}</span>
                                          </div>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Delivery & Payment specifications */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-200 dark:border-slate-850">
                                  <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
                                    <h5 className="font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{t.deliveryAddress}</h5>
                                    <div className="flex gap-2">
                                      <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                                      <span>{order.address}</span>
                                    </div>
                                    <div className="flex gap-2">
                                      <Phone className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                                      <span>{order.phone}</span>
                                    </div>
                                  </div>

                                  <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
                                    <h5 className="font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{t.paymentInfo}</h5>
                                    <div className="flex gap-2 items-center">
                                      <CreditCard className="w-4 h-4 text-slate-400" />
                                      <span>
                                        {order.paymentMethod === 'card'
                                          ? `${lang === 'UZ' ? 'Karta orqali to\'landi' : lang === 'EN' ? 'Paid by Card' : 'Оплачено картой'} (${order.cardNumber || 'Karta'})`
                                          : (lang === 'UZ' ? 'Eshik oldida naqd pulda to\'lanadi' : lang === 'EN' ? 'Cash on delivery' : 'Оплата наличными при получении')}
                                      </span>
                                    </div>
                                    <div className="flex gap-2 items-center text-emerald-600 dark:text-emerald-400 font-semibold">
                                      <Package className="w-4 h-4" />
                                      <span>{t.freeDeliveryService}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
