/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'UZ' | 'EN' | 'RU';

export interface TranslationSet {
  brandName: string;
  sleekEdition: string;
  catalog: string;
  newArrivals: string;
  discounts: string;
  brands: string;
  searchPlaceholder: string;
  myOrders: string;
  cart: string;
  heroBadge: string;
  heroTitle: string;
  heroTitleAccent: string;
  heroDesc: string;
  originalLabel: string;
  originalSub: string;
  freeDeliveryLabel: string;
  freeDeliverySub: string;
  exchangeLabel: string;
  exchangeSub: string;
  catalogTitle: string;
  catalogSub: string;
  categoriesLabel: string;
  orderHistoryLabel: string;
  allLabel: string;
  emptySearch: string;
  emptySearchDesc: string;
  backToCatalog: string;
  footerDesc: string;
  categoriesFooter: string;
  runningShoes: string;
  basketballShoes: string;
  footballShoes: string;
  lifestyleShoes: string;
  contactFooter: string;
  paymentFooter: string;
  paymentFooterDesc: string;
  rightsReserved: string;
  stayInTouch: string;
  sizeSelect: string;
  colorSelect: string;
  priceLabel: string;
  addToCart: string;
  reviewsCount: string;
  cartEmpty: string;
  cartEmptyDesc: string;
  startShopping: string;
  subtotal: string;
  deliveryCost: string;
  deliveryFree: string;
  totalSum: string;
  checkoutBtn: string;
  checkoutTitle: string;
  orderSuccessTitle: string;
  orderSuccessDesc: string;
  orderCode: string;
  buyer: string;
  phone: string;
  address: string;
  paymentType: string;
  cardPayment: string;
  cashPayment: string;
  checkoutFormTitle1: string;
  fullNameLabel: string;
  phoneLabel: string;
  addressLabel: string;
  checkoutFormTitle2: string;
  cardPaymentTitle: string;
  savedCardsLabel: string;
  cardNumberLabel: string;
  expiryLabel: string;
  cvvLabel: string;
  cashPaymentDesc: string;
  orderSummary: string;
  completeCheckout: string;
  completingCheckout: string;
  orderHistoryTitle: string;
  noOrdersYet: string;
  noOrdersYetDesc: string;
  purchasedShoes: string;
  deliveryAddress: string;
  paymentInfo: string;
  freeDeliveryService: string;
  onlineAdvisor: string;
  chatWelcome: string;
  chatPlaceholder: string;
  clearChat: string;
  viewDetails: string;
  aiThinking: string;
  allCategories: string;
  runningCat: string;
  basketballCat: string;
  footballCat: string;
  lifestyleCat: string;
}

export const TRANSLATIONS: Record<Language, TranslationSet> = {
  UZ: {
    brandName: "SportStep",
    sleekEdition: "Sleek nashri",
    catalog: "Katalog",
    newArrivals: "Yangi kelganlar",
    discounts: "Chegirmalar",
    brands: "Brendlar",
    searchPlaceholder: "Qidirish (masalan Nike, Adidas)...",
    myOrders: "Buyurtmalarim",
    cart: "Savat",
    heroBadge: "Yangi Mavsum Kolleksiyasi",
    heroTitle: "Chegarasiz Chidamlilik Va",
    heroTitleAccent: "Yuqori Chaqqonlik",
    heroDesc: "Biz faqat original, yuqori sifatli va zamonaviy sport krossovkalarini taklif etamiz. O'zbekiston bo'ylab 24 soat ichida mutlaqo bepul yetkazib beramiz!",
    originalLabel: "100% Original",
    originalSub: "Kafolatlangan",
    freeDeliveryLabel: "Bepul Yetkazish",
    freeDeliverySub: "Butun O'zbekiston",
    exchangeLabel: "7 Kun Oson",
    exchangeSub: "Almashtirish",
    catalogTitle: "Mahsulotlar Katalogi",
    catalogSub: "Mashg'ulotlaringiz va hayot tarzingizga mos poyabzalni tanlang",
    categoriesLabel: "Toifalar",
    orderHistoryLabel: "Buyurtmalar Tarixi",
    allLabel: "Hammasi",
    emptySearch: "Hech narsa topilmadi",
    emptySearchDesc: "Kiritilgan kalit so'z yoki rukn bo'yicha mahsulot topilmadi. Qidiruv so'zini o'zgartirib qaytadan ko'ring.",
    backToCatalog: "Katalogga qaytish",
    footerDesc: "O'zbekistondagi eng yirik, ishonchli va zamonaviy sport poyabzallari do'koni. Dunyo tan olgan brendlar faqat bizda!",
    categoriesFooter: "Ruknlar",
    runningShoes: "Yugurish krossovkalari",
    basketballShoes: "Basketbol krossovkalari",
    footballShoes: "Butsalar (Futbol)",
    lifestyleShoes: "Kundalik krossovkalar",
    contactFooter: "Aloqa",
    paymentFooter: "To'lov va Xizmat",
    paymentFooterDesc: "Bizda to'lovlar simulyatsiya qilingan karta to'lovi yoki eshik oldida naqd pul orqali qabul qilinadi. Buyurtmangiz Toshkentda 12 soatda, viloyatlarga 24 soatda bepul yetkaziladi.",
    rightsReserved: "SportStep. Barcha huquqlar himoyalangan.",
    stayInTouch: "Biz bilan doimo aloqada bo'ling",
    sizeSelect: "O'lchamni tanlang:",
    colorSelect: "Rangni tanlang:",
    priceLabel: "Narxi:",
    addToCart: "Savatga qo'shish",
    reviewsCount: "ta sharh",
    cartEmpty: "Savatingiz hozircha bo'sh",
    cartEmptyDesc: "Do'konimizni ko'rib chiqing va o'zingizga yoqqan sport oyoq kiyimlarini bu yerga qo'shing.",
    startShopping: "Xarid qilish",
    subtotal: "Mahsulotlar jami:",
    deliveryCost: "Yetkazib berish:",
    deliveryFree: "Bepul (Aksiya)",
    totalSum: "Umumiy jami:",
    checkoutBtn: "Buyurtma berish",
    checkoutTitle: "Xaridni Rasmiylashtirish",
    orderSuccessTitle: "Rahmat, buyurtmangiz qabul qilindi!",
    orderSuccessDesc: "Tez orada menejerlarimiz siz bilan telefon orqali bog'lanishadi va yetkazib berishni tasdiqlashadi.",
    orderCode: "Buyurtma kodi:",
    buyer: "Xaridor:",
    phone: "Telefon:",
    address: "Manzil:",
    paymentType: "To'lov turi:",
    cardPayment: "Karta orqali",
    cashPayment: "Naqd pul (eshikda)",
    checkoutFormTitle1: "1. Yetkazib berish ma'lumotlari",
    fullNameLabel: "Ism va Familiyangiz *",
    phoneLabel: "Telefon raqamingiz *",
    addressLabel: "Yetkazib berish manzili *",
    checkoutFormTitle2: "2. To'lov turi",
    cardPaymentTitle: "Plastik Karta Ma'lumotlari",
    savedCardsLabel: "Tezkor to'lov kartalari (Tanlash uchun bosing):",
    cardNumberLabel: "Karta raqami *",
    expiryLabel: "Amal qilish muddati *",
    cvvLabel: "CVV kodi *",
    cashPaymentDesc: "Buyurtmangiz uyingizga yetkazilganda kuryerga milliy valyutada naqd pulda yoki Humo/Uzcard terminali orqali to'lovni amalga oshirasiz.",
    orderSummary: "Buyurtma xulosasi",
    completeCheckout: "Buyurtmani Yakunlash",
    completingCheckout: "Buyurtma rasmiylashtirilmoqda...",
    orderHistoryTitle: "Buyurtmalarim Tarixi",
    noOrdersYet: "Hali hech narsa buyurtma qilmagansiz",
    noOrdersYetDesc: "Siz bergan buyurtmalar barchasi shu yerda saqlanadi va yetkazib berish holatini kuzatib borishingiz mumkin bo'ladi.",
    purchasedShoes: "Xarid qilingan poyabzallar",
    deliveryAddress: "Yetkazib berish manzili",
    paymentInfo: "To'lov ma'lumoti",
    freeDeliveryService: "Kuryer xizmati: Bepul yetkazib berish",
    onlineAdvisor: "Online • O'zbekcha AI",
    chatWelcome: "Salom! Men do'konimizning sport kiyimlari bo'yicha sun'iy intellekt maslahatchisiman. 🏃‍♂️🏀\n\nSizga qanday sport poyabzali kerak? Jismoniy faolligingiz (yugurish, basketbol, futbol) yoki kundalik kiyish uchun mos modelni tanlashda yordam berishim mumkin. Qanday poyabzal qidiryapsiz?",
    chatPlaceholder: "Butsa bormi? Yugurishga nima bor...",
    clearChat: "Yozishmalarni tozalash",
    viewDetails: "Batafsil ko'rish",
    aiThinking: "AI o'ylamoqda...",
    allCategories: "Barchasi",
    runningCat: "Yugurish",
    basketballCat: "Basketbol",
    footballCat: "Futbol",
    lifestyleCat: "Kundalik"
  },
  EN: {
    brandName: "SportStep",
    sleekEdition: "Sleek Edition",
    catalog: "Catalog",
    newArrivals: "New Arrivals",
    discounts: "Discounts",
    brands: "Brands",
    searchPlaceholder: "Search (e.g. Nike, Adidas)...",
    myOrders: "My Orders",
    cart: "Cart",
    heroBadge: "New Season Collection",
    heroTitle: "Limitless Durability And",
    heroTitleAccent: "High Agility",
    heroDesc: "We offer only original, high quality, and stylish sports shoes. Absolutely free delivery within 24 hours across Uzbekistan!",
    originalLabel: "100% Original",
    originalSub: "Guaranteed",
    freeDeliveryLabel: "Free Delivery",
    freeDeliverySub: "All Uzbekistan",
    exchangeLabel: "7-Day Easy",
    exchangeSub: "Exchange",
    catalogTitle: "Product Catalog",
    catalogSub: "Choose the perfect footwear for your training and lifestyle",
    categoriesLabel: "Categories",
    orderHistoryLabel: "Order History",
    allLabel: "All",
    emptySearch: "No products found",
    emptySearchDesc: "No products matched your search keyword or category. Please adjust your keywords and try again.",
    backToCatalog: "Back to catalog",
    footerDesc: "The largest, most reliable and modern sports footwear store in Uzbekistan. World-famous brands only with us!",
    categoriesFooter: "Categories",
    runningShoes: "Running Shoes",
    basketballShoes: "Basketball Shoes",
    footballShoes: "Cleats (Football)",
    lifestyleShoes: "Casual Sneakers",
    contactFooter: "Contact",
    paymentFooter: "Payment & Service",
    paymentFooterDesc: "We accept payments simulated via card payment or cash on delivery. Your order is delivered free within 12 hours in Tashkent, and 24 hours to regions.",
    rightsReserved: "SportStep. All rights reserved.",
    stayInTouch: "Always stay in touch with us",
    sizeSelect: "Select size:",
    colorSelect: "Select color:",
    priceLabel: "Price:",
    addToCart: "Add to Cart",
    reviewsCount: "reviews",
    cartEmpty: "Your cart is empty",
    cartEmptyDesc: "Browse our store and add sports footwear you like here.",
    startShopping: "Shop Now",
    subtotal: "Subtotal:",
    deliveryCost: "Delivery:",
    deliveryFree: "Free (Promo)",
    totalSum: "Total:",
    checkoutBtn: "Place Order",
    checkoutTitle: "Checkout Process",
    orderSuccessTitle: "Thank you, your order was received!",
    orderSuccessDesc: "Our managers will contact you via phone shortly to confirm delivery details.",
    orderCode: "Order code:",
    buyer: "Buyer:",
    phone: "Phone:",
    address: "Address:",
    paymentType: "Payment Method:",
    cardPayment: "By Card",
    cashPayment: "Cash on delivery",
    checkoutFormTitle1: "1. Delivery Information",
    fullNameLabel: "Full Name *",
    phoneLabel: "Phone Number *",
    addressLabel: "Delivery Address *",
    checkoutFormTitle2: "2. Payment Method",
    cardPaymentTitle: "Card Details",
    savedCardsLabel: "Fast Payment Cards (Click to select):",
    cardNumberLabel: "Card Number *",
    expiryLabel: "Expiry Date *",
    cvvLabel: "CVV Code *",
    cashPaymentDesc: "You will pay cash to the courier upon delivery, or via Humo/Uzcard terminal when your order arrives.",
    orderSummary: "Order Summary",
    completeCheckout: "Complete Order",
    completingCheckout: "Processing your order...",
    orderHistoryTitle: "My Orders History",
    noOrdersYet: "You have not placed any orders yet",
    noOrdersYetDesc: "All your placed orders will be shown here, where you can monitor delivery status.",
    purchasedShoes: "Purchased Footwear",
    deliveryAddress: "Delivery Address",
    paymentInfo: "Payment Info",
    freeDeliveryService: "Courier Service: Free Delivery",
    onlineAdvisor: "Online • English/Uzbek AI",
    chatWelcome: "Hello! I am your sports footwear virtual AI assistant. 🏃‍♂️🏀\n\nWhat kind of shoes are you looking for? I can help you select models for running, basketball, football, or everyday lifestyle. Feel free to ask me!",
    chatPlaceholder: "Any football cleats? Running shoes under 1.5M...",
    clearChat: "Clear conversation",
    viewDetails: "View Details",
    aiThinking: "AI is thinking...",
    allCategories: "All",
    runningCat: "Running",
    basketballCat: "Basketball",
    footballCat: "Football",
    lifestyleCat: "Casual"
  },
  RU: {
    brandName: "SportStep",
    sleekEdition: "Sleek издание",
    catalog: "Каталог",
    newArrivals: "Новинки",
    discounts: "Скидки",
    brands: "Бренды",
    searchPlaceholder: "Поиск (например Nike, Adidas)...",
    myOrders: "Мои заказы",
    cart: "Корзина",
    heroBadge: "Коллекция Нового Сезона",
    heroTitle: "Безграничная Прочность И",
    heroTitleAccent: "Высокая Скорость",
    heroDesc: "Мы предлагаем только оригинальную, высококачественную и стильную спортивную обувь. Абсолютно бесплатная доставка по всему Узбекистану в течение 24 часов!",
    originalLabel: "100% Оригинал",
    originalSub: "Гарантировано",
    freeDeliveryLabel: "Бесплатная Доставка",
    freeDeliverySub: "По всему Узбекистану",
    exchangeLabel: "7 Дней Простой",
    exchangeSub: "Обмен товара",
    catalogTitle: "Каталог Товаров",
    catalogSub: "Выберите идеальную обувь для ваших тренировок и повседневной жизни",
    categoriesLabel: "Категории",
    orderHistoryLabel: "История Заказов",
    allLabel: "Все",
    emptySearch: "Ничего не найдено",
    emptySearchDesc: "Товары по вашему поисковому слову или категории не найдены. Пожалуйста, измените запрос.",
    backToCatalog: "Вернуться в каталог",
    footerDesc: "Крупнейший, самый надежный и современный магазин спортивной обуви в Узбекистане. Мировые бренды только у нас!",
    categoriesFooter: "Разделы",
    runningShoes: "Беговые кроссовки",
    basketballShoes: "Баскетбольные кроссовки",
    footballShoes: "Бутсы (Футбол)",
    lifestyleShoes: "Повседневные кроссовки",
    contactFooter: "Контакты",
    paymentFooter: "Оплата и Услуги",
    paymentFooterDesc: "Мы принимаем платежи с помощью карты или наличными при получении. Ваш заказ доставляется бесплатно в течение 12 часов в Ташкенте и 24 часов в регионы.",
    rightsReserved: "SportStep. Все права защищены.",
    stayInTouch: "Всегда оставайтесь с нами на связи",
    sizeSelect: "Выберите размер:",
    colorSelect: "Выберите цвет:",
    priceLabel: "Цена:",
    addToCart: "В корзину",
    reviewsCount: "отзывов",
    cartEmpty: "Ваша корзина пуста",
    cartEmptyDesc: "Просмотрите наш магазин и добавьте понравившуюся обувь сюда.",
    startShopping: "Купить сейчас",
    subtotal: "Сумма товаров:",
    deliveryCost: "Доставка:",
    deliveryFree: "Бесплатно (Промо)",
    totalSum: "Итого к оплате:",
    checkoutBtn: "Оформить заказ",
    checkoutTitle: "Оформление заказа",
    orderSuccessTitle: "Спасибо, ваш заказ принят!",
    orderSuccessDesc: "Наши менеджеры свяжутся с вами по телефону в ближайшее время для подтверждения доставки.",
    orderCode: "Код заказа:",
    buyer: "Покупатель:",
    phone: "Телефон:",
    address: "Адрес доставки:",
    paymentType: "Способ оплаты:",
    cardPayment: "Картой онлайн",
    cashPayment: "Наличными при получении",
    checkoutFormTitle1: "1. Информация о доставке",
    fullNameLabel: "Имя и Фамилия *",
    phoneLabel: "Номер телефона *",
    addressLabel: "Адрес доставки *",
    checkoutFormTitle2: "2. Способ оплаты",
    cardPaymentTitle: "Данные пластиковой карты",
    savedCardsLabel: "Быстрый выбор карты (Нажмите для выбора):",
    cardNumberLabel: "Номер карты *",
    expiryLabel: "Срок действия *",
    cvvLabel: "Код CVV *",
    cashPaymentDesc: "Вы оплатите наличными курьеру или через терминал Humo/Uzcard при получении заказа.",
    orderSummary: "Итого по заказу",
    completeCheckout: "Завершить заказ",
    completingCheckout: "Оформление вашего заказа...",
    orderHistoryTitle: "История моих заказов",
    noOrdersYet: "Вы еще не сделали ни одного заказа",
    noOrdersYetDesc: "Все ваши оформленные заказы будут отображаться здесь, где вы сможете отслеживать статус доставки.",
    purchasedShoes: "Приобретенная обувь",
    deliveryAddress: "Адрес доставки",
    paymentInfo: "Оплата",
    freeDeliveryService: "Служба доставки: Бесплатная доставка",
    onlineAdvisor: "Онлайн • Консультант AI",
    chatWelcome: "Здравствуйте! Я виртуальный AI-консультант нашего магазина спортивной обуви. 🏃‍♂️🏀\n\nКакая спортивная обувь вас интересует? Я помогу вам подобрать модели для бега, баскетбола, футбола или повседневного ношения. Задавайте вопросы!",
    chatPlaceholder: "Есть бутсы? Кроссовки для бега до 1.5 млн...",
    clearChat: "Очистить чат",
    viewDetails: "Подробнее",
    aiThinking: "AI думает...",
    allCategories: "Все",
    runningCat: "Бег",
    basketballCat: "Баскетбол",
    footballCat: "Футбол",
    lifestyleCat: "Повседневные"
  }
};

// Simple localized helper for shoes descriptions and names
export const getLocalizedShoe = (shoe: any, lang: Language) => {
  if (lang === 'UZ') return shoe;
  
  // High quality translations for shoe names and descriptions
  const dict: Record<string, { name: string; desc: string }> = {
    'shoe-1': {
      name: lang === 'EN' ? 'Air Zoom Pegasus 40' : 'Air Zoom Pegasus 40',
      desc: lang === 'EN' 
        ? 'The most popular sneaker designed for running and fitness. A lightweight and responsive Zoom Air cushion gives energy to every stride. Breathable mesh upper keeps feet cool and dry.'
        : 'Самые популярные кроссовки для бега и фитнеса. Легкая и упругая амортизация Zoom Air возвращает энергию при каждом шаге. Дышащий сетчатый верх сохраняет прохладу.'
    },
    'shoe-2': {
      name: lang === 'EN' ? 'Ultraboost Light 23' : 'Ultraboost Light 23',
      desc: lang === 'EN'
        ? 'The lightest Ultraboost sneaker in Adidas history. Boost capsules return maximum energy. Primeknit upper wraps perfectly around the foot and is crafted with recycled ocean plastic.'
        : 'Самые легкие кроссовки Ultraboost в истории Adidas. Капсулы Boost возвращают максимум энергии. Верх Primeknit идеально облегает ногу и сделан из океанического пластика.'
    },
    'shoe-3': {
      name: lang === 'EN' ? 'LeBron XX Trinity' : 'LeBron XX Trinity',
      desc: lang === 'EN'
        ? 'LeBron James\' landmark 20th signature basketball shoe. Designed with an ultra-low profile for supreme court speed. Cushlon midsole and Zoom Air units provide soft landings.'
        : 'Юбилейные двадцатые баскетбольные кроссовки Леброна Джеймса. Сверхнизкий профиль для максимальной скорости на площадке. Подошва Cushlon и вставки Zoom Air дают мягкое приземление.'
    },
    'shoe-4': {
      name: lang === 'EN' ? 'Suede Classic XXI' : 'Suede Classic XXI',
      desc: lang === 'EN'
        ? 'Legendary retro-styled sneaker that fits any casual outfit. Crafted with authentic suede leather and a durable rubber sole, making it comfortable and stylish.'
        : 'Легендарные ретро-кроссовки, которые дополнят любой повседневный образ. Изготовлены из натуральной замши со стойкой резиновой подошвой для комфорта.'
    },
    'shoe-5': {
      name: lang === 'EN' ? 'Mercurial Zoom Superfly 9' : 'Mercurial Zoom Superfly 9',
      desc: lang === 'EN'
        ? 'Football cleats specifically built for explosive speed on the pitch. Zoom Air unit provides a springy sensation. Flyknit collar locks in your ankle securely and comfortably.'
        : 'Футбольные бутсы, разработанные для взрывной скорости на поле. Вставка Zoom Air дает пружинящий эффект. Воротник Flyknit надежно фиксирует лодыжку.'
    },
    'shoe-6': {
      name: lang === 'EN' ? 'Predator Accuracy.1 FG' : 'Predator Accuracy.1 FG',
      desc: lang === 'EN'
        ? 'Adidas Predator cleats for absolute ball control and pinpoint shots. High Definition Grip rubber elements on the upper guarantee perfect contact and spin.'
        : 'Бутсы Adidas Predator для абсолютного контроля мяча и точных ударов. Резиновые элементы High Definition Grip на верхнем слое гарантируют идеальный контакт.'
    },
    'shoe-7': {
      name: lang === 'EN' ? 'Classic Leather Vector' : 'Classic Leather Vector',
      desc: lang === 'EN'
        ? 'The most famous lifestyle sneaker model by Reebok. Stitched with soft genuine leather providing prolonged walking comfort. Merging retro aesthetic with modern comfort.'
        : 'Самая известная повседневная модель кроссовок от Reebok. Сшита из мягкой натуральной кожи для долгой комфортной ходьбы. Сочетание ретро-стиля и комфорта.'
    },
    'shoe-8': {
      name: lang === 'EN' ? 'Curry Flow 10' : 'Curry Flow 10',
      desc: lang === 'EN'
        ? 'Stephen Curry\'s 10th anniversary signature basketball model. UA Flow cushioning system makes it significantly lighter and offers stellar traction. Fully rubberless foam tech.'
        : 'Юбилейная десятая баскетбольная модель Стефена Карри. Амортизация UA Flow делает кроссовки легкими и дает потрясающее сцепление. Полностью безрезиновая подошва.'
    }
  };

  const localized = dict[shoe.id];
  if (!localized) return shoe;

  return {
    ...shoe,
    name: localized.name,
    description: localized.desc,
    category: lang === 'EN' 
      ? (shoe.category === 'Yugurish' ? 'Running' : shoe.category === 'Basketbol' ? 'Basketball' : shoe.category === 'Futbol' ? 'Football' : 'Casual')
      : lang === 'RU'
        ? (shoe.category === 'Yugurish' ? 'Бег' : shoe.category === 'Basketbol' ? 'Баскетбол' : shoe.category === 'Futbol' ? 'Футбол' : 'Повседневные')
        : shoe.category
  };
};
