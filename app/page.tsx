// ═══════════════════════════════════════════════════════════════════════════
// ШАБЛОН ЛЕНДИНГА ДЛЯ РЕСТОРАНА
// ═══════════════════════════════════════════════════════════════════════════
// 
// Это production-ready шаблон лендинга для ресторана с современным 
// артизанальным дизайном. Все данные — плейсхолдеры.
//
// ИНСТРУКЦИЯ ПО НАСТРОЙКЕ:
// 1. Откройте файл lib/template-data.ts
// 2. Замените все плейсхолдеры [В КВАДРАТНЫХ СКОБКАХ] на реальные данные
// 3. Замените Unsplash-ссылки на фото вашего ресторана
// 4. Настройте метаданные в app/layout.tsx
//
// ═══════════════════════════════════════════════════════════════════════════

import { Navbar } from "@/components/restaurant/navbar"
import { Hero } from "@/components/restaurant/hero"
import { Menu } from "@/components/restaurant/menu"
import { Booking } from "@/components/restaurant/booking"
import { Gallery } from "@/components/restaurant/gallery"
import { Chef } from "@/components/restaurant/chef"
import { Reviews } from "@/components/restaurant/reviews"
import { Events } from "@/components/restaurant/events"
import { Contacts } from "@/components/restaurant/contacts"
import { Footer } from "@/components/restaurant/footer"

export default function RestaurantLandingPage() {
  return (
    <main className="min-h-screen bg-cream">
      {/* Секция 1: Навигация */}
      <Navbar />

      {/* Секция 2: Главный экран (Hero) */}
      <Hero />

      {/* Секция 3: Меню */}
      <Menu />

      {/* Секция 4: Бронирование + Доставка */}
      <Booking />

      {/* Секция 5: Галерея (Атмосфера) */}
      <Gallery />

      {/* Секция 6: Шеф-повар */}
      <Chef />

      {/* Секция 7: Отзывы */}
      <Reviews />

      {/* Секция 8: Особые форматы */}
      <Events />

      {/* Секция 9: Контакты + Футер */}
      <Contacts />
      <Footer />
    </main>
  )
}
