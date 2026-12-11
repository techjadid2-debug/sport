/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { SHOES_DATA } from './src/types.js';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini SDK lazily to prevent crash if key is missing on start
let ai: GoogleGenAI | null = null;
function getGemini(): GoogleGenAI {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is missing in the environment.");
    }
    ai = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return ai;
}

// In-memory backend orders backup
const orders: any[] = [];

// API endpoints
app.get('/api/products', (req, res) => {
  res.json(SHOES_DATA);
});

app.post('/api/orders', (req, res) => {
  const { items, totalPrice, fullName, phone, address, paymentMethod, cardNumber } = req.body;
  
  if (!items || !items.length || !fullName || !phone || !address) {
    return res.status(400).json({ error: "Barcha kerakli maydonlarni to'ldiring!" });
  }

  const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
  const newOrder = {
    id: orderId,
    items,
    totalPrice,
    fullName,
    phone,
    address,
    paymentMethod,
    cardNumber: cardNumber ? `**** **** **** ${cardNumber.slice(-4)}` : undefined,
    status: 'Kutilmoqda',
    date: new Date().toLocaleString('uz-UZ')
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
});

app.get('/api/orders', (req, res) => {
  res.json(orders);
});

app.post('/api/chat', async (req, res) => {
  const { messages, lang } = req.body;
  const currentLang = lang || 'UZ';
  
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Noto'g'ri xabarlar formati!" });
  }

  try {
    const gemini = getGemini();

    let systemInstruction = '';

    if (currentLang === 'EN') {
      systemInstruction = `You are the AI sports shoe consultant for 'SportStep'. You help clients choose the best athletic shoes (sneakers, cleats) and answer their questions.
Here is the available catalog of shoes and their details:
${JSON.stringify(SHOES_DATA, null, 2)}

Recommend the best shoes based on user needs like running, basketball, football, or casual wear.
Whenever you recommend a shoe, you MUST write its ID inside a special tag like this: '[RECOMMEND: shoe-X]' (e.g., '[RECOMMEND: shoe-1]'). This allows the customer to view the product directly.
Example: 'I highly recommend the Air Zoom Pegasus 40 [RECOMMEND: shoe-1]. It is lightweight and extremely comfortable.'

Communicate with the customer in English, in an extremely polite, friendly, and professional manner. If asked unrelated topics, politely guide them back to sports footwear.`;
    } else if (currentLang === 'RU') {
      systemInstruction = `Вы — ИИ-консультант магазина спортивной обуви 'SportStep'. Вы помогаете клиентам выбирать лучшую спортивную обувь (кроссовки, бутсы) и отвечаете на их вопросы.
Вот доступный каталог обуви и их подробности:
${JSON.stringify(SHOES_DATA, null, 2)}

Рекомендуйте лучшие модели в зависимости от потребностей клиента, таких как бег, баскетбол, футбол или повседневная носка.
Каждый раз, когда вы рекомендуете обувь, вы ОБЯЗАТЕЛЬНО должны указывать ее ID в специальном теге: '[RECOMMEND: shoe-X]' (например, '[RECOMMEND: shoe-1]'). Это позволит клиенту сразу же просмотреть товар.
Пример: 'Для бега отлично подойдет модель Air Zoom Pegasus 40 [RECOMMEND: shoe-1]. Она легкая и очень удобная.'

Общайтесь с клиентом на русском языке, в исключительно вежливой, дружелюбной и профессиональной манере. Если задаются вопросы на отвлеченные темы, вежливо вернитесь к спортивной обуви.`;
    } else {
      systemInstruction = `Siz 'Sport Oyoq Kiyimlari Do'koni' do'konining sun'iy intellekt maslahatchisisiz. Siz mijozlarga sport poyabzallarini (krossovkalar, butsalar) tanlashda va ularning savollariga javob berishda yordam berasiz.
Sizda do'kondagi quyidagi poyabzallar ro'yxati va ularning to'liq ma'lumoti bor:
${JSON.stringify(SHOES_DATA, null, 2)}

Mijozning yugurish, basketbol, futbol yoki kundalik kiyish kabi ehtiyojlariga mos keladigan eng yaxshi krossovkalarni tanlab bering.
Har safar biror krossovkani tavsiya qilganda, matn ichida ALBATTA uning ID sini mana bunday maxsus tegda yozing: '[RECOMMEND: shoe-X]' (masalan, '[RECOMMEND: shoe-1]'). Bu orqali mijoz ekranda o'sha mahsulotni to'g'ridan-to'g'ri ko'ra oladi va xarid qiladi.
Masalan: 'Sizga yugurish uchun Air Zoom Pegasus 40 juda mos keladi [RECOMMEND: shoe-1]. U yengil va juda qulay'.

Mijoz bilan o'zbek tilida, nihoyatda muloyim, do'stona va professional ohangda muloqot qiling. Do'konga tegishli bo'lmagan mavzular haqida savollar berilsa, muloyimlik bilan faqat sport oyoq kiyimlari bo'yicha yordam bera olishingizni ta'kidlang.`;
    }

    // Map history to the required format for generateContent
    const contents = messages.map((m: any) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.text }]
    }));

    const response = await gemini.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    const text = response.text || "Kechirasiz, javob tayyorlashda texnik muammo yuz berdi. Iltimos qayta urunib ko'ring.";
    
    // Check if there is a recommendation code
    let recommendedShoeId: string | undefined;
    const match = text.match(/\[RECOMMEND:\s*(shoe-\d+)\]/);
    if (match) {
      recommendedShoeId = match[1];
    }

    res.json({
      text,
      recommendedShoeId
    });

  } catch (error: any) {
    console.error("Gemini API server error:", error);
    res.status(500).json({ error: "Sun'iy intellekt maslahatchisi hozirda offline rejimda. Iltimos keyinroq sinab ko'ring." });
  }
});

// Configure Vite and Asset hosting
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Server] Sport Oyoq Kiyimlari server running on http://localhost:${PORT}`);
  });
}

startServer();
