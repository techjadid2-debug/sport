/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, CreditCard, Landmark, CheckCircle2, ShoppingBag, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, Order } from '../types';
import { Language, TRANSLATIONS } from '../translations';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onOrderSuccess: (order: Order) => void;
  lang: Language;
}

export default function CheckoutModal({ isOpen, onClose, cartItems, onOrderSuccess, lang }: CheckoutModalProps) {
  const t = TRANSLATIONS[lang];

  // Form state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash'>('card');
  
  // Simulated Card State
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isCvvFocused, setIsCvvFocused] = useState(false);

  const [loading, setLoading] = useState(false);
  const [successOrder, setSuccessOrder] = useState<Order | null>(null);

  const formatPrice = (price: number) => {
    return price.toLocaleString('uz-UZ') + " so'm";
  };

  const totalPrice = cartItems.reduce((acc, item) => acc + item.shoe.price * item.quantity, 0);

  // Masking card number helper (adds space every 4 digits)
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, '');
    const formatted = rawValue.substring(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardNumber(formatted);
  };

  // Masking expiry date helper (MM/YY)
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, '');
    let formatted = rawValue.substring(0, 4);
    if (formatted.length > 2) {
      formatted = `${formatted.substring(0, 2)}/${formatted.substring(2)}`;
    }
    setCardExpiry(formatted);
  };

  // Masking phone number (ensure +998 start and numbers only after)
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.startsWith('+998 ')) {
      const rest = value.slice(5).replace(/\D/g, '').substring(0, 9);
      // Format as +998 (90) 123-4567
      let formatted = '+998 ';
      if (rest.length > 0) {
        formatted += `(${rest.substring(0, 2)}`;
      }
      if (rest.length > 2) {
        formatted += `) ${rest.substring(2, 5)}`;
      }
      if (rest.length > 5) {
        formatted += `-${rest.substring(5, 7)}`;
      }
      if (rest.length > 7) {
        formatted += `-${rest.substring(7, 9)}`;
      }
      setPhone(formatted);
    } else {
      setPhone('+998 ');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || phone.length < 19 || !address.trim()) {
      alert(lang === 'UZ' ? "Iltimos, yetkazib berish ma'lumotlarini to'liq to'ldiring!" : lang === 'EN' ? "Please fill in delivery details fully!" : "Пожалуйста, заполните все данные доставки!");
      return;
    }

    if (paymentMethod === 'card' && (cardNumber.replace(/\s/g, '').length < 16 || cardExpiry.length < 5)) {
      alert(lang === 'UZ' ? "Iltimos, to'lov kartasi ma'lumotlarini to'g'ri kiriting!" : lang === 'EN' ? "Please fill in valid card details!" : "Пожалуйста, введите корректные данные карты!");
      return;
    }

    setLoading(true);

    try {
      // Send order to API
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: cartItems.map(item => ({
            shoeId: item.shoe.id,
            name: item.shoe.name,
            brand: item.shoe.brand,
            price: item.shoe.price,
            image: item.shoe.image,
            selectedSize: item.selectedSize,
            selectedColor: item.selectedColor.name,
            quantity: item.quantity
          })),
          totalPrice,
          fullName,
          phone,
          address,
          paymentMethod,
          cardNumber: paymentMethod === 'card' ? cardNumber : undefined
        }),
      });

      if (!response.ok) {
        throw new Error("Order submission failed");
      }

      const createdOrder: Order = await response.json();
      setSuccessOrder(createdOrder);
      onOrderSuccess(createdOrder);

    } catch (err) {
      console.error(err);
      alert(lang === 'UZ' ? "Kechirasiz, buyurtmani qabul qilishda texnik xatolik bo'ldi. Qayta urinib ko'ring." : lang === 'EN' ? "Sorry, something went wrong with your order." : "Извините, произошла ошибка при оформлении заказа.");
    } finally {
      setLoading(false);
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
            onClick={() => !loading && !successOrder && onClose()}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 25 }}
            className="relative bg-white dark:bg-slate-900 w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden border border-slate-100 dark:border-slate-800 z-10"
          >
            {/* Header */}
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950/50">
              <h2 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                {successOrder ? t.orderSuccessTitle : t.checkoutTitle}
              </h2>
              {!loading && (
                <button
                  onClick={onClose}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1.5 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8">
              {successOrder ? (
                /* Success View */
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-8 px-4 flex flex-col items-center max-w-xl mx-auto space-y-6"
                >
                  <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-950 text-emerald-500 dark:text-emerald-400 rounded-full flex items-center justify-center shadow-lg shadow-emerald-50 dark:shadow-none border border-emerald-100 dark:border-emerald-900">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white">{t.orderSuccessTitle}</h3>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">
                      {t.orderCode} <span className="font-bold text-slate-800 dark:text-slate-200">{successOrder.id}</span>. 
                      {t.orderSuccessDesc}
                    </p>
                  </div>

                  {/* Summary Box */}
                  <div className="w-full bg-slate-50 dark:bg-slate-950 rounded-xl p-5 border border-slate-100 dark:border-slate-800 text-left text-xs space-y-3">
                    <div className="flex justify-between border-b border-slate-200/60 dark:border-slate-800 pb-2">
                      <span className="text-slate-500 dark:text-slate-400 font-medium">{t.buyer}</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{successOrder.fullName}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-200/60 dark:border-slate-800 pb-2">
                      <span className="text-slate-500 dark:text-slate-400 font-medium">{t.phone}</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{successOrder.phone}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-200/60 dark:border-slate-800 pb-2">
                      <span className="text-slate-500 dark:text-slate-400 font-medium">{t.address}</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200 text-right">{successOrder.address}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-200/60 dark:border-slate-800 pb-2">
                      <span className="text-slate-500 dark:text-slate-400 font-medium">{t.paymentType}</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {successOrder.paymentMethod === 'card' ? t.cardPayment : t.cashPayment}
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-black pt-2">
                      <span className="text-slate-900 dark:text-white">{t.totalSum}</span>
                      <span className="text-indigo-600 dark:text-indigo-400">{formatPrice(successOrder.totalPrice)}</span>
                    </div>
                  </div>

                  <button
                    onClick={onClose}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-3 rounded-xl shadow-lg shadow-indigo-100 dark:shadow-none transition-all active:scale-95 cursor-pointer"
                  >
                    {t.backToCatalog}
                  </button>
                </motion.div>
              ) : (
                /* Checkout Form View */
                <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-slate-800 dark:text-slate-100">
                  {/* Left Column: Client details */}
                  <div className="lg:col-span-6 space-y-6">
                    <h3 className="font-bold text-slate-950 dark:text-white text-base border-b border-slate-100 dark:border-slate-800 pb-2">
                      {t.checkoutFormTitle1}
                    </h3>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                          {t.fullNameLabel}
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Murod Aliyev"
                          className="w-full bg-slate-50/50 dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 focus:bg-white dark:focus:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm transition-all outline-hidden text-slate-800 dark:text-white font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                          {t.phoneLabel}
                        </label>
                        <input
                          type="text"
                          required
                          value={phone}
                          onChange={handlePhoneChange}
                          placeholder="+998 (XX) XXX-XXXX"
                          className="w-full bg-slate-50/50 dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 focus:bg-white dark:focus:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm transition-all outline-hidden text-slate-800 dark:text-white font-medium font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                          {t.addressLabel}
                        </label>
                        <textarea
                          required
                          rows={3}
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Toshkent sh., Yunusobod tumani, 4-mavze..."
                          className="w-full bg-slate-50/50 dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 focus:bg-white dark:focus:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm transition-all outline-hidden text-slate-800 dark:text-white font-medium leading-relaxed"
                        />
                      </div>
                    </div>

                    <h3 className="font-bold text-slate-950 dark:text-white text-base border-b border-slate-100 dark:border-slate-800 pt-4 pb-2">
                      {t.checkoutFormTitle2}
                    </h3>

                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('card')}
                        className={`p-4 rounded-xl border flex flex-col items-center gap-2 cursor-pointer transition-all ${
                          paymentMethod === 'card'
                            ? 'border-indigo-600 bg-indigo-50/40 dark:bg-indigo-950/40 text-indigo-750 dark:text-indigo-300 font-bold shadow-sm'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 font-medium'
                        }`}
                      >
                        <CreditCard className="w-5 h-5" />
                        <span className="text-xs">{t.cardPayment}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod('cash')}
                        className={`p-4 rounded-xl border flex flex-col items-center gap-2 cursor-pointer transition-all ${
                          paymentMethod === 'cash'
                            ? 'border-indigo-600 bg-indigo-50/40 dark:bg-indigo-950/40 text-indigo-750 dark:text-indigo-300 font-bold shadow-sm'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 font-medium'
                        }`}
                      >
                        <Landmark className="w-5 h-5" />
                        <span className="text-xs">{t.cashPayment}</span>
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Payment cards + Summary */}
                  <div className="lg:col-span-6 flex flex-col justify-between space-y-6 bg-slate-50/60 dark:bg-slate-950/40 p-5 md:p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <div>
                      {paymentMethod === 'card' ? (
                        /* Card Mode: Animated Card Simulator */
                        <div className="space-y-6">
                          <h3 className="font-bold text-slate-900 dark:text-white text-sm">{t.cardPaymentTitle}</h3>
                          
                          {/* Simulated Credit Card Visual */}
                          <div className="relative w-full aspect-[1.586/1] max-w-[340px] mx-auto perspective">
                            <motion.div
                              animate={{ rotateY: isCvvFocused ? 180 : 0 }}
                              transition={{ duration: 0.6, type: 'spring' }}
                              className="relative w-full h-full transform-style-3d shadow-xl rounded-2xl text-white font-mono select-none"
                            >
                              {/* FRONT OF THE CARD */}
                              <div className="absolute inset-0 w-full h-full backface-hidden bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-800 rounded-2xl p-6 flex flex-col justify-between overflow-hidden">
                                {/* Decor details */}
                                <div className="absolute right-0 bottom-0 w-48 h-48 bg-indigo-600/10 rounded-full blur-2xl" />
                                <div className="flex items-start justify-between">
                                  {/* Chip and Contactless */}
                                  <div className="space-y-1.5">
                                    <div className="w-10 h-7 bg-amber-400/80 rounded-md shadow-xs border border-amber-300" />
                                    <span className="text-[7px] text-slate-400 font-sans tracking-widest font-bold">EMV CHIP</span>
                                  </div>
                                  <span className="text-indigo-400 font-bold text-sm tracking-wider font-sans italic">SportPay</span>
                                </div>

                                <div className="space-y-4">
                                  {/* Card Number */}
                                  <div className="text-lg tracking-[0.2em] font-medium text-slate-100">
                                    {cardNumber || '•••• •••• •••• ••••'}
                                  </div>

                                  {/* Holder & Expiry */}
                                  <div className="flex justify-between items-end text-xs">
                                    <div className="space-y-0.5 max-w-[70%]">
                                      <span className="text-[8px] text-slate-400 uppercase font-sans tracking-wider block">{lang === 'UZ' ? 'Karta egasi' : lang === 'EN' ? 'Card holder' : 'Владелец'}</span>
                                      <span className="font-medium truncate text-slate-100 uppercase text-xs tracking-wider block">
                                        {fullName || 'ISM FAMILIYA'}
                                      </span>
                                    </div>
                                    <div className="space-y-0.5 shrink-0 text-right">
                                      <span className="text-[8px] text-slate-400 uppercase font-sans tracking-wider block">{lang === 'UZ' ? 'Muddati' : lang === 'EN' ? 'Expiry' : 'Срок'}</span>
                                      <span className="font-medium text-slate-100 text-xs tracking-wider block">
                                        {cardExpiry || 'MM/YY'}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* BACK OF THE CARD */}
                              <div className="absolute inset-0 w-full h-full backface-hidden bg-gradient-to-bl from-slate-950 to-slate-900 rounded-2xl py-6 flex flex-col justify-between [transform:rotateY(180deg)]">
                                <div className="w-full h-11 bg-slate-800" />
                                <div className="px-6 space-y-4">
                                  <div className="flex items-center gap-3">
                                    <div className="flex-1 h-8 bg-slate-200/90 rounded text-right pr-3 flex items-center justify-end text-slate-800 font-sans italic text-sm font-semibold select-none">
                                      {cardNumber.replace(/\s/g, '').substring(0, 12).replace(/./g, '*')}
                                    </div>
                                    <div className="w-14 h-8 bg-amber-100 text-slate-900 rounded flex items-center justify-center font-bold font-mono shadow-inner">
                                      {cardCvv || '•••'}
                                    </div>
                                  </div>
                                  <span className="text-[8px] text-slate-500 font-sans leading-tight block">
                                    {lang === 'UZ' ? 'Ushbu karta do\'konimizda xavfsiz simulyatsiya qilinadi.' : lang === 'EN' ? 'This card is securely simulated in our checkout.' : 'Эта карта безопасно симулируется в нашей кассе.'}
                                  </span>
                                </div>
                              </div>
                            </motion.div>
                          </div>

                          {/* Saved Cards switcher (from Sleek Interface design) */}
                          <div className="space-y-3">
                            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider block">{t.savedCardsLabel}</span>
                            
                            <div className="flex flex-col gap-2.5">
                              {/* Visa Card selection */}
                              <button
                                type="button"
                                onClick={() => {
                                  setCardNumber('4482 2341 8905 9012');
                                  setCardExpiry('12/28');
                                  setCardCvv('912');
                                }}
                                className={`p-3 rounded-xl border flex items-center justify-between text-left transition-all cursor-pointer ${
                                  cardNumber.startsWith('4482')
                                    ? 'border-indigo-600 bg-indigo-50/30 dark:bg-indigo-950/30'
                                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-white'
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-6 bg-slate-800 rounded flex items-center justify-center text-[10px] text-white font-bold tracking-tighter">VISA</div>
                                  <div>
                                    <p className="font-bold text-xs text-slate-800 dark:text-white">4482 **** **** 9012</p>
                                    <p className="text-[10px] text-slate-500 dark:text-slate-400">{lang === 'UZ' ? 'Asosiy karta' : lang === 'EN' ? 'Primary card' : 'Основная карта'}</p>
                                  </div>
                                </div>
                                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${cardNumber.startsWith('4482') ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300'}`}>
                                  {cardNumber.startsWith('4482') && <span className="w-1.5 h-1.5 rounded-full bg-white block" />}
                                </div>
                              </button>

                              {/* Humo Card selection */}
                              <button
                                type="button"
                                onClick={() => {
                                  setCardNumber('9860 1256 7384 4432');
                                  setCardExpiry('10/29');
                                  setCardCvv('432');
                                }}
                                className={`p-3 rounded-xl border flex items-center justify-between text-left transition-all cursor-pointer ${
                                  cardNumber.startsWith('9860')
                                    ? 'border-indigo-600 bg-indigo-50/30 dark:bg-indigo-950/30'
                                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-white'
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-6 bg-blue-600 rounded flex items-center justify-center text-[9px] text-white font-extrabold">Humo</div>
                                  <div>
                                    <p className="font-bold text-xs text-slate-800 dark:text-white">9860 **** **** 4432</p>
                                    <p className="text-[10px] text-slate-500 dark:text-slate-400">{lang === 'UZ' ? 'Tezkor to\'lov' : lang === 'EN' ? 'Fast payment' : 'Быстрый платеж'}</p>
                                  </div>
                                </div>
                                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${cardNumber.startsWith('9860') ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300'}`}>
                                  {cardNumber.startsWith('9860') && <span className="w-1.5 h-1.5 rounded-full bg-white block" />}
                                </div>
                              </button>
                            </div>
                          </div>

                          {/* Card Input fields */}
                          <div className="grid grid-cols-12 gap-4">
                            <div className="col-span-12">
                              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">
                                {t.cardNumberLabel}
                              </label>
                              <input
                                type="text"
                                required={paymentMethod === 'card'}
                                value={cardNumber}
                                onChange={handleCardNumberChange}
                                placeholder="8600 1234 5678 9012"
                                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm transition-all outline-hidden text-slate-800 dark:text-white font-medium font-mono"
                              />
                            </div>

                            <div className="col-span-6">
                              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">
                                {t.expiryLabel}
                              </label>
                              <input
                                type="text"
                                required={paymentMethod === 'card'}
                                value={cardExpiry}
                                onChange={handleExpiryChange}
                                placeholder="MM/YY"
                                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm transition-all outline-hidden text-slate-800 dark:text-white font-medium font-mono"
                              />
                            </div>

                            <div className="col-span-6">
                              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">
                                {t.cvvLabel}
                              </label>
                              <input
                                type="password"
                                required={paymentMethod === 'card'}
                                value={cardCvv}
                                onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').substring(0, 3))}
                                onFocus={() => setIsCvvFocused(true)}
                                onBlur={() => setIsCvvFocused(false)}
                                placeholder="123"
                                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm transition-all outline-hidden text-slate-800 dark:text-white font-medium font-mono"
                              />
                            </div>
                          </div>
                        </div>
                      ) : (
                        /* Cash Mode message */
                        <div className="space-y-3 py-4 text-center">
                          <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center mx-auto shadow-xs">
                            <Landmark className="w-6 h-6" />
                          </div>
                          <h4 className="font-bold text-slate-800 dark:text-white text-sm">{t.cashPayment}</h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm mx-auto">
                            {t.cashPaymentDesc}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Order summary box */}
                    <div className="border-t border-slate-200/60 dark:border-slate-800 pt-5 space-y-4">
                      <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs uppercase tracking-wider">{t.orderSummary}</h4>
                      <div className="max-h-24 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
                        {cartItems.map((item, index) => (
                          <div key={index} className="flex justify-between items-center text-xs">
                            <span className="text-slate-600 dark:text-slate-400 truncate max-w-[70%] font-medium">
                              {item.shoe.name} <span className="text-slate-400 dark:text-slate-500 font-bold">(x{item.quantity})</span>
                            </span>
                            <span className="text-slate-800 dark:text-white font-bold">{formatPrice(item.shoe.price * item.quantity)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-between items-end border-t border-slate-200 dark:border-slate-800 pt-4 text-slate-900 dark:text-white font-black">
                        <span className="text-sm">{t.subtotal}</span>
                        <span className="text-xl text-indigo-600 dark:text-indigo-400">{formatPrice(totalPrice)}</span>
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-indigo-100 dark:shadow-none transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>{t.completingCheckout}</span>
                          </>
                        ) : (
                          <span>{t.completeCheckout}</span>
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
