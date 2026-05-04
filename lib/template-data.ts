export const TEMPLATE_DATA = {
  brand: { 
    name: "Уголёк", 
    tagline: "Гастробистро в центре Томска" 
  },
  hero: { 
    headline: "Уголёк",
    headlineAccent: "гастробистро",
    conceptTag: "гастробистро · Томск",
    subheadline: "Авторская кухня на углях. Атмосфера, в которой хочется задержаться. Бронь столов и доставка в Телеграм.",
    rating: "4.7",
    workingHours: "Открыто до 24:00",
    feature: "Бронь · Доставка · Авторское меню",
    imageCaption: "блюдо месяца"
  },
  nav: {
    links: [
      { label: "Меню", href: "#menu" },
      { label: "О нас", href: "#chef" },
      { label: "Бронь", href: "#booking" },
      { label: "Доставка", href: "#booking" },
      { label: "Контакты", href: "#contacts" },
    ],
  },
  menu: {
    subtitle: "Авторская кухня на углях — от закусок до десертов",
    categories: [
      { id: "appetizers", name: "Закуски" },
      { id: "hot", name: "Горячее" },
      { id: "grill", name: "С углей" },
      { id: "burgers", name: "Бургеры" },
      { id: "desserts", name: "Десерты" },
      { id: "drinks", name: "Напитки" },
    ],
    items: {
      appetizers: [
        { name: "Авторская закуска", description: "Описание из меню Уголька", price: "по меню", image: "https://images.unsplash.com/photo-1541014741259-de529411b96a?w=400&h=400&fit=crop" },
        { name: "Сезонный салат", description: "Свежие ингредиенты от шефа", price: "по меню", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=400&fit=crop" },
        { name: "Брускетта от шефа", description: "Хрустящий хлеб с авторской начинкой", price: "по меню", image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=400&fit=crop" },
        { name: "Тартар", description: "Классика в авторской подаче", price: "по меню", image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=400&h=400&fit=crop" },
        { name: "Сырное плато", description: "Авторская подборка сыров", price: "по меню", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=400&fit=crop" },
        { name: "Закуска дня", description: "Меняется каждый день — спрашивайте у официанта", price: "по меню", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=400&fit=crop" },
      ],
      hot: [
        { name: "Авторское горячее", description: "Фирменное блюдо шефа", price: "по меню", image: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=400&h=400&fit=crop" },
        { name: "Паста дня", description: "Домашняя паста с сезонным соусом", price: "по меню", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=400&fit=crop" },
        { name: "Ризотто", description: "Кремовое ризотто с грибами", price: "по меню", image: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=400&fit=crop" },
        { name: "Утка в апельсине", description: "Классика в авторской подаче", price: "по меню", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=400&fit=crop" },
        { name: "Стейк лосося", description: "С овощами на гриле", price: "по меню", image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=400&fit=crop" },
        { name: "Курица по-домашнему", description: "Сочная и ароматная", price: "по меню", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=400&fit=crop" },
      ],
      grill: [
        { name: "Стейк рибай", description: "Мраморная говядина на углях", price: "по меню", image: "https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=400&fit=crop" },
        { name: "Шашлык из баранины", description: "Маринован по авторскому рецепту", price: "по меню", image: "https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=400&h=400&fit=crop" },
        { name: "Куриные крылья", description: "Хрустящие, в авторском соусе", price: "по меню", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=400&fit=crop" },
        { name: "Овощи на гриле", description: "Сезонные овощи с травами", price: "по меню", image: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400&h=400&fit=crop" },
      ],
      burgers: [
        { name: "Бургер Уголёк", description: "Фирменный бургер заведения", price: "по меню", image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=400&fit=crop" },
        { name: "Чизбургер классический", description: "С двойным сыром и беконом", price: "по меню", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop" },
        { name: "Бургер с курицей", description: "Сочная куриная котлета", price: "по меню", image: "https://images.unsplash.com/photo-1550317138-10000687a72b?w=400&h=400&fit=crop" },
        { name: "Веган-бургер", description: "На основе растительной котлеты", price: "по меню", image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&h=400&fit=crop" },
      ],
      desserts: [
        { name: "Тирамису", description: "Классический итальянский десерт", price: "по меню", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=400&fit=crop" },
        { name: "Чизкейк дня", description: "Меняется ежедневно", price: "по меню", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop" },
        { name: "Шоколадный фондан", description: "С ванильным мороженым", price: "по меню", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=400&fit=crop" },
        { name: "Сорбет", description: "Освежающий, на сезонных ягодах", price: "по меню", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=400&fit=crop" },
      ],
      drinks: [
        { name: "Авторские лимонады", description: "Сезонные вкусы от бариста", price: "по меню", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=400&fit=crop" },
        { name: "Кофе спешелти", description: "Свежеобжаренные зёрна", price: "по меню", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=400&h=400&fit=crop" },
        { name: "Чай авторский", description: "Травяные смеси", price: "по меню", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop" },
        { name: "Винная карта", description: "Подбор от сомелье", price: "по меню", image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=400&fit=crop" },
        { name: "Авторские коктейли", description: "Бар-меню от миксолога", price: "по меню", image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=400&fit=crop" },
      ],
    },
  },
  delivery: {
    title: "Доставим вкус Уголька к вам",
    bullets: [
      "Доставка по Томску",
      "Заказ от 1000 ₽",
      "Связь через Телеграм или WhatsApp",
    ],
  },
  gallery: {
    heading: "Атмосфера, в которой хочется задержаться",
    zones: [
      { name: "Основной зал", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=800&fit=crop" },
      { name: "Барная стойка", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=400&fit=crop" },
      { name: "Лаунж-зона", image: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=400&h=600&fit=crop" },
      { name: "У окна", image: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=400&h=400&fit=crop" },
      { name: "Кухня на углях", image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&h=400&fit=crop" },
      { name: "Уютный уголок", image: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=400&h=400&fit=crop" },
    ],
  },
  chef: {
    label: "наша команда",
    name: "Шеф-повар Уголька",
    quote: "Гастробистро — это уют семейной кухни и техника большого ресторана.",
    bio: [
      "Уголёк — это место, где встречаются авторская кухня и томская душевность. Мы готовим на углях, потому что верим: огонь даёт еде характер.",
      "Каждое блюдо в нашем меню — результат экспериментов и любви к ремеслу. Здесь нет случайных позиций — только то, во что мы влюблены сами.",
    ],
    achievements: [
      "Авторская кухня на углях",
      "Сезонное меню",
      "Авторские коктейли",
    ],
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=500&h=700&fit=crop",
  },
  reviews: {
    heading: "Что говорят гости",
    subtitle: "Отзывы посетителей Уголька в Томске",
    items: [
      {
        text: "Шикарное место в Томске — атмосфера уютная, кухня на высоте. Особенно понравились блюда с углей. Обязательно вернёмся!",
        initials: "АК",
        name: "Анна К.",
        detail: "Постоянный гость",
      },
      {
        text: "Отличное гастробистро на Ленина. Авторские лимонады — отдельный кайф. Бронируйте заранее, по выходным много людей.",
        initials: "МВ",
        name: "Михаил В.",
        detail: "Гость из Новосибирска",
      },
      {
        text: "Бургеры здесь одни из лучших в городе. Команда внимательная, шеф выходит к гостям — приятный человек. Рекомендую!",
        initials: "ЕР",
        name: "Елена Р.",
        detail: "Любитель бургеров",
      },
    ],
  },
  events: {
    heading: "Особые форматы",
    items: [
      {
        title: "Бронь столика",
        description: "Забронируйте стол заранее — мы подготовим лучший вариант с учётом ваших пожеланий",
        price: "Бесплатно",
      },
      {
        title: "Банкеты и события",
        description: "Проводим дни рождения, корпоративы, свидания — отдельные зоны и индивидуальное меню",
        price: "По запросу",
      },
      {
        title: "Доставка по Томску",
        description: "Закажите любимые блюда домой через Телеграм или WhatsApp",
        price: "от 1000 ₽",
      },
    ],
  },
  contacts: {
    heading: "Свяжитесь с нами",
    address: "г. Томск, проспект Ленина, 62",
    phone: "+7 913 846 20 20",
    whatsapp: "79138462020",
    telegram: "ugolek_bistro",
    instagram: "ugolek_bistro",
    workingHours: "Пн-Чт 12:00-24:00 · Пт-Сб 12:00-02:00 · Вс 12:00-24:00",
    mapEmbed: "",
  },
  footer: {
    copyright: "2026 Уголёк, гастробистро",
    links: [
      { label: "Меню", href: "#menu" },
      { label: "Бронирование", href: "#booking" },
      { label: "Доставка", href: "#booking" },
      { label: "Контакты", href: "#contacts" },
    ],
  },
}
