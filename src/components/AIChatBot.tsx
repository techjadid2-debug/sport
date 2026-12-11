/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Loader2, RefreshCw, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Message, Shoe, SHOES_DATA } from '../types';
import { Language, TRANSLATIONS } from '../translations';

interface AIChatBotProps {
  onViewShoe: (shoe: Shoe) => void;
  lang: Language;
}

export default function AIChatBot({ onViewShoe, lang }: AIChatBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[lang];

  // Helper translations for localized bot interaction
  const welcomeText = {
    UZ: "Salom! Men do'konimizning sport kiyimlari bo'yicha sun'iy intellekt maslahatchisiman. 🏃‍♂️🏀\n\nSizga qanday sport poyabzali kerak? Jismoniy faolligingiz (yugurish, basketbol, futbol) yoki kundalik kiyish uchun mos modelni tanlashda yordam berishim mumkin. Qanday poyabzal qidiryapsiz?",
    EN: "Hello! I am our store's sports shoe AI assistant. 🏃‍♂️🏀\n\nWhat kind of athletic footwear do you need? I can help you choose the perfect model for running, basketball, football, or daily wear. What are you looking for?",
    RU: "Здравствуйте! Я ИИ-консультант нашего магазина спортивной обуви. 🏃‍♂️🏀\n\nКакая спортивная обувь вам нужна? Я могу помочь вам выбрать подходящую модель для бега, баскетбола, футбола или повседневной носки. Что вы ищете?"
  };

  const errorText = {
    UZ: "Kechirasiz, sun'iy intellekt maslahatchisi bilan aloqa vaqtincha uzildi. Iltimos, qaytadan urinib ko'ring.",
    EN: "Sorry, connection to the AI advisor was temporarily lost. Please try again.",
    RU: "Извините, соединение с ИИ-консультантом временно прервано. Пожалуйста, попробуйте еще раз."
  };

  const thinkingText = {
    UZ: "AI o'ylamoqda...",
    EN: "AI is thinking...",
    RU: "ИИ думает..."
  };

  const placeholderText = {
    UZ: "Butsa bormi? Yugurishga nima bor...",
    EN: "Got running shoes? What about football...",
    RU: "Есть ли бутсы? Что посоветуете для бега..."
  };

  const botTitle = {
    UZ: "AI Maslahatchi",
    EN: "AI Assistant",
    RU: "ИИ Помощник"
  };

  const statusSub = {
    UZ: "Online • O'zbekcha AI",
    EN: "Online • English AI",
    RU: "В сети • Русский ИИ"
  };

  // Initialize with welcome message when language changes or starts
  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text: welcomeText[lang],
        timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, [lang]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || loading) return;

    const userMessage: Message = {
      id: 'msg-' + Date.now(),
      role: 'user',
      text: inputText,
      timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({ role: m.role, text: m.text })),
          lang: lang // Pass current language context to the AI
        }),
      });

      if (!response.ok) {
        throw new Error("Chat API failed");
      }

      const data = await response.json();

      // Clean response text from the [RECOMMEND: shoe-X] tag to make it human friendly
      const cleanedText = data.text.replace(/\[RECOMMEND:\s*shoe-\d+\]/gi, '').trim();

      const assistantMessage: Message = {
        id: 'msg-' + Date.now() + '-ai',
        role: 'assistant',
        text: cleanedText,
        timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
        recommendedShoeId: data.recommendedShoeId
      };

      setMessages(prev => [...prev, assistantMessage]);

    } catch (err) {
      console.error(err);
      const errorMessage: Message = {
        id: 'msg-' + Date.now() + '-error',
        role: 'assistant',
        text: errorText[lang],
        timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text: welcomeText[lang],
        timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  // Find recommended shoe helper
  const getRecommendedShoe = (shoeId?: string): Shoe | undefined => {
    if (!shoeId) return undefined;
    return SHOES_DATA.find(s => s.id === shoeId);
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('uz-UZ') + " so'm";
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Floating Action Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full flex items-center justify-center shadow-xl cursor-pointer shadow-indigo-200 dark:shadow-none border border-indigo-500 relative group"
        title={botTitle[lang]}
      >
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
        </span>
        <Sparkles className="w-6 h-6 animate-pulse group-hover:rotate-12 transition-transform" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 50, x: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 50, x: 20 }}
            transition={{ type: 'spring', damping: 20, stiffness: 260 }}
            className="absolute bottom-16 right-0 w-[90vw] sm:w-[380px] h-[500px] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 flex flex-col overflow-hidden text-slate-800 dark:text-slate-100"
          >
            {/* Header */}
            <div className="p-4 bg-indigo-600 dark:bg-indigo-750 text-white flex justify-between items-center shadow-md">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white/25 rounded-full flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-wide">{botTitle[lang]}</h3>
                  <span className="text-[10px] text-emerald-300 font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 block" />
                    {statusSub[lang]}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-1">
                <button
                  onClick={clearChat}
                  className="p-1 hover:bg-white/10 rounded-full transition-colors text-white/80 hover:text-white cursor-pointer"
                  title="Clear chat history"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-white/10 rounded-full transition-colors text-white/80 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 bg-slate-50/50 dark:bg-slate-950/20 space-y-4">
              {messages.map((m) => {
                const recommendedShoe = getRecommendedShoe(m.recommendedShoeId);
                return (
                  <div key={m.id} className="space-y-2">
                    <div className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                          m.role === 'user'
                            ? 'bg-indigo-600 text-white rounded-br-none shadow-xs'
                            : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-none shadow-xs border border-slate-100 dark:border-slate-750 whitespace-pre-line'
                        }`}
                      >
                        {m.text}
                        <span
                          className={`text-[9px] block text-right mt-1.5 font-medium ${
                            m.role === 'user' ? 'text-white/65' : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {m.timestamp}
                        </span>
                      </div>
                    </div>

                    {/* Shoe Recommendation Interactive Card */}
                    {recommendedShoe && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 5 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="bg-white dark:bg-slate-800 border border-indigo-100 dark:border-slate-700 rounded-xl p-3 shadow-sm max-w-[85%] ml-1 flex gap-3"
                      >
                        <img
                          src={recommendedShoe.image}
                          alt={recommendedShoe.name}
                          referrerPolicy="no-referrer"
                          className="w-14 h-14 rounded-lg object-cover bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 shrink-0"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <h5 className="font-bold text-xs text-slate-900 dark:text-white truncate">{recommendedShoe.name}</h5>
                            <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold">{formatPrice(recommendedShoe.price)}</span>
                          </div>
                          
                          <button
                            onClick={() => {
                              onViewShoe(recommendedShoe);
                              setIsOpen(false);
                            }}
                            className="mt-1 w-full bg-slate-100 dark:bg-slate-700 hover:bg-indigo-50 dark:hover:bg-indigo-900 hover:text-indigo-700 dark:hover:text-indigo-300 text-slate-700 dark:text-slate-300 font-bold text-[10px] py-1.5 px-2 rounded-md transition-colors flex items-center justify-center gap-1 border border-transparent hover:border-indigo-100 dark:hover:border-slate-600 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>{t.viewDetails}</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                );
              })}
              
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl rounded-bl-none px-4 py-3 shadow-xs text-slate-400 dark:text-slate-500 flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-indigo-600 dark:text-indigo-400" />
                    <span className="text-xs font-semibold">{thinkingText[lang]}</span>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Send Input Area */}
            <form onSubmit={handleSend} className="p-3 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={loading}
                placeholder={placeholderText[lang]}
                className="flex-1 bg-slate-50/50 dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 focus:bg-white dark:focus:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2.5 text-xs transition-all outline-hidden text-slate-800 dark:text-white font-medium"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || loading}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-100 dark:disabled:bg-slate-800 text-white disabled:text-slate-400 dark:disabled:text-slate-600 p-2.5 rounded-xl shadow-md transition-colors shrink-0 flex items-center justify-center cursor-pointer active:scale-95"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
