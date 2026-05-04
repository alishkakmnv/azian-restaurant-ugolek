// ═══════════════════════════════════════════════════════════════════════════
// ЗАМЕНИТЬ: Все данные ниже — это плейсхолдеры. Замените их реальными данными
// ресторана перед публикацией. Валюта указана как "₸ / ₽" для совместимости.
// ═══════════════════════════════════════════════════════════════════════════

export const TEMPLATE_DATA = {
  // ЗАМЕНИТЬ: Основная информация о бренде
  brand: {
    name: "[НАЗВАНИЕ РЕСТОРАНА]",
    tagline: "[СЛОГАН В 3-5 СЛОВ]",
  },

  // ЗАМЕНИТЬ: Секция Hero
  hero: {
    conceptTag: "[КОРОТКОЕ ОПИСАНИЕ КОНЦЕПЦИИ]",
    headline: "[ГЛАВНЫЙ ЗАГОЛОВОК]",
    headlineAccent: "[АКЦЕНТНОЕ СЛОВО]", // Последнее слово — будет терракотовым курсивом
    subheadline: "[ПОДЗАГОЛОВОК В 1-2 ПРЕДЛОЖЕНИЯ, ОПИСЫВАЮЩИХ АТМОСФЕРУ И КУХНЮ РЕСТОРАНА]",
    rating: "[РЕЙТИНГ]",
    workingHours: "[РЕЖИМ РАБОТЫ]",
    feature: "[УНИКАЛЬНАЯ ФИШКА]",
    imageCaption: "[ПОДПИСЬ К ФОТО]",
  },

  // ЗАМЕНИТЬ: Навигация
  nav: {
    links: [
      { label: "Меню", href: "#menu" },
      { label: "О нас", href: "#chef" },
      { label: "Бронь", href: "#booking" },
      { label: "Доставка", href: "#booking" },
      { label: "Контакты", href: "#contacts" },
    ],
  },

  // ЗАМЕНИТЬ: Меню — категории и блюда
  menu: {
    subtitle: "[ПОДЗАГОЛОВОК ПРО МЕНЮ — О ЛОКАЛЬНЫХ ПРОДУКТАХ ИЛИ КОНЦЕПЦИИ]",
    categories: [
      { id: "appetizers", name: "Закуски" },
      { id: "hot", name: "Горячее" },
      { id: "main", name: "Основные блюда" },
      { id: "steaks", name: "Стейки" },
      { id: "desserts", name: "Десерты" },
      { id: "drinks", name: "Напитки" },
    ],
    items: {
      appetizers: [
        { name: "[НАЗВАНИЕ БЛЮДА 1]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1541014741259-de529411b96a?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 2]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 3]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 4]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 5]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 6]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=400&fit=crop" },
      ],
      hot: [
        { name: "[НАЗВАНИЕ БЛЮДА 1]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 2]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 3]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 4]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 5]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 6]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=400&fit=crop" },
      ],
      main: [
        { name: "[НАЗВАНИЕ БЛЮДА 1]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 2]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 3]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 4]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 5]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 6]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=400&h=400&fit=crop" },
      ],
      steaks: [
        { name: "[НАЗВАНИЕ БЛЮДА 1]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 2]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 3]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 4]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 5]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 6]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=400&fit=crop" },
      ],
      desserts: [
        { name: "[НАЗВАНИЕ БЛЮДА 1]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 2]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 3]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 4]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 5]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 6]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop" },
      ],
      drinks: [
        { name: "[НАЗВАНИЕ БЛЮДА 1]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 2]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 3]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 4]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 5]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=400&fit=crop" },
        { name: "[НАЗВАНИЕ БЛЮДА 6]", description: "[ОПИСАНИЕ БЛЮДА В 1-2 СТРОКИ]", price: "[ЦЕНА]", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=400&fit=crop" },
      ],
    } as Record<string, Array<{ name: string; description: string; price: string; image: string }>>,
  },

  // ЗАМЕНИТЬ: Информация о доставке
  delivery: {
    title: "Доставим вкус к вам",
    bullets: [
      "[ИНФОРМАЦИЯ О ДОСТАВКЕ — СРОКИ]",
      "[ИНФОРМАЦИЯ О МИНИМАЛЬНОМ ЗАКАЗЕ]",
      "[ИНФОРМАЦИЯ О СПОСОБЕ ЗАКАЗА]",
    ],
  },

  // ЗАМЕНИТЬ: Галерея — названия зон
  gallery: {
    heading: "Пространство, где замедляется время",
    zones: [
      { name: "[НАЗВАНИЕ ЗОНЫ 1]", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=800&fit=crop" },
      { name: "[НАЗВАНИЕ ЗОНЫ 2]", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=400&fit=crop" },
      { name: "[НАЗВАНИЕ ЗОНЫ 3]", image: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=400&h=600&fit=crop" },
      { name: "[НАЗВАНИЕ ЗОНЫ 4]", image: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=400&h=400&fit=crop" },
      { name: "[НАЗВАНИЕ ЗОНЫ 5]", image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&h=400&fit=crop" },
      { name: "[НАЗВАНИЕ ЗОНЫ 6]", image: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=400&h=400&fit=crop" },
    ],
  },

  // ЗАМЕНИТЬ: Информация о шеф-поваре
  chef: {
    label: "шеф-повар & основатель",
    name: "[ИМЯ ШЕФА]",
    quote: "[ЦИТАТА ШЕФА В 1 ПРЕДЛОЖЕНИЕ О ФИЛОСОФИИ КУХНИ]",
    bio: [
      "[БИОГРАФИЯ ШЕФА — АБЗАЦ 1 О ПУТИ: ОБРАЗОВАНИЕ, ОПЫТ, КАК ПРИШЁЛ В ПРОФЕССИЮ]",
      "[БИОГРАФИЯ ШЕФА — АБЗАЦ 2 О ФИЛОСОФИИ: ПОДХОД К ГОТОВКЕ, ЦЕННОСТИ, ИСТОЧНИКИ ВДОХНОВЕНИЯ]",
    ],
    achievements: [
      "[ДОСТИЖЕНИЕ 1]",
      "[ДОСТИЖЕНИЕ 2]",
      "[ДОСТИЖЕНИЕ 3]",
    ],
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=500&h=700&fit=crop",
  },

  // ЗАМЕНИТЬ: Отзывы гостей
  reviews: {
    heading: "Что говорят гости",
    subtitle: "[ОБЩИЙ РЕЙТИНГ И ИСТОЧНИКИ — НАПРИМЕР: 4.9 на Google · 5.0 на 2GIS]",
    items: [
      {
        text: "[ТЕКСТ ОТЗЫВА В 2-3 ПРЕДЛОЖЕНИЯ — ПОЛОЖИТЕЛЬНЫЙ ОПЫТ ГОСТЯ]",
        initials: "[ИН]",
        name: "[ИМЯ КЛИЕНТА]",
        detail: "[ВОЗРАСТ ИЛИ КОНТЕКСТ]",
      },
      {
        text: "[ТЕКСТ ОТЗЫВА В 2-3 ПРЕДЛОЖЕНИЯ — ПОЛОЖИТЕЛЬНЫЙ ОПЫТ ГОСТЯ]",
        initials: "[ИН]",
        name: "[ИМЯ КЛИЕНТА]",
        detail: "[ВОЗРАСТ ИЛИ КОНТЕКСТ]",
      },
      {
        text: "[ТЕКСТ ОТЗЫВА В 2-3 ПРЕДЛОЖЕНИЯ — ПОЛОЖИТЕЛЬНЫЙ ОПЫТ ГОСТЯ]",
        initials: "[ИН]",
        name: "[ИМЯ КЛИЕНТА]",
        detail: "[ВОЗРАСТ ИЛИ КОНТЕКСТ]",
      },
    ],
  },

  // ЗАМЕНИТЬ: Особые форматы и события
  events: {
    heading: "Особые форматы",
    items: [
      {
        title: "[НАЗВАНИЕ ФОРМАТА 1]",
        description: "[ОПИСАНИЕ В 1-2 СТРОКИ]",
        price: "[ЦЕНА/УСЛОВИЯ]",
      },
      {
        title: "[НАЗВАНИЕ ФОРМАТА 2]",
        description: "[ОПИСАНИЕ В 1-2 СТРОКИ]",
        price: "[ЦЕНА/УСЛОВИЯ]",
      },
      {
        title: "[НАЗВАНИЕ ФОРМАТА 3]",
        description: "[ОПИСАНИЕ В 1-2 СТРОКИ]",
        price: "[ЦЕНА/УСЛОВИЯ]",
      },
    ],
  },

  // ЗАМЕНИТЬ: Контактная информация
  contacts: {
    heading: "Свяжитесь с нами",
    address: "[АДРЕС — УЛИЦА, ДОМ]",
    phone: "[ТЕЛЕФОН]",
    whatsapp: "[WHATSAPP — НОМЕР ДЛЯ ССЫЛКИ]",
    telegram: "[TELEGRAM — USERNAME]",
    instagram: "[INSTAGRAM — USERNAME]",
    workingHours: "[РЕЖИМ РАБОТЫ]",
    mapEmbed: "", // ЗАМЕНИТЬ: Вставьте URL для iframe Google Maps
  },

  // ЗАМЕНИТЬ: Футер
  footer: {
    copyright: "[ГОД] [НАЗВАНИЕ РЕСТОРАНА]",
    links: [
      { label: "Меню", href: "#menu" },
      { label: "Бронирование", href: "#booking" },
      { label: "Доставка", href: "#booking" },
      { label: "Контакты", href: "#contacts" },
    ],
  },
}

export type TemplateData = typeof TEMPLATE_DATA
