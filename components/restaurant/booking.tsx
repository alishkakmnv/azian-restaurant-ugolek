"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Check, Minus, Plus, MessageCircle, ArrowRight } from "lucide-react"
import { TEMPLATE_DATA } from "@/lib/template-data"

export function Booking() {
  const [guests, setGuests] = useState(2)
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    name: "",
    phone: "",
    notes: "",
  })

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  const timeSlots = [
    "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
    "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
    "18:00", "18:30", "19:00", "19:30", "20:00", "20:30",
    "21:00", "21:30", "22:00", "22:30",
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // ЗАМЕНИТЬ: Добавьте логику отправки формы
    console.log({ ...formData, guests })
  }

  return (
    <section id="booking" className="py-20 lg:py-32 bg-beige paper-texture relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Booking Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={sectionVariants}
          >
            <h2 className="font-serif text-4xl sm:text-5xl mb-3">Забронируйте столик</h2>
            <p className="font-serif italic text-charcoal/70 text-lg mb-8">
              Подтверждение в WhatsApp за несколько минут
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-charcoal/80 mb-2">
                  Дата
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                  className="w-full px-5 py-4 bg-cream border border-charcoal/15 rounded-xl 
                    focus:outline-none focus:ring-2 focus:ring-terracotta focus:border-transparent
                    transition-all"
                />
              </div>

              {/* Time */}
              <div>
                <label className="block text-sm font-medium text-charcoal/80 mb-2">
                  Время
                </label>
                <select
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  required
                  className="w-full px-5 py-4 bg-cream border border-charcoal/15 rounded-xl 
                    focus:outline-none focus:ring-2 focus:ring-terracotta focus:border-transparent
                    transition-all appearance-none"
                >
                  <option value="">Выберите время</option>
                  {timeSlots.map((time) => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>

              {/* Guests */}
              <div>
                <label className="block text-sm font-medium text-charcoal/80 mb-2">
                  Количество гостей
                </label>
                <div className="flex items-center gap-4">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                    className="w-12 h-12 rounded-full bg-cream border border-charcoal/15 
                      flex items-center justify-center hover:border-terracotta transition-colors"
                  >
                    <Minus className="w-5 h-5" />
                  </motion.button>
                  <span className="font-serif text-2xl w-12 text-center">{guests}</span>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setGuests(Math.min(12, guests + 1))}
                    className="w-12 h-12 rounded-full bg-cream border border-charcoal/15 
                      flex items-center justify-center hover:border-terracotta transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-charcoal/80 mb-2">
                  Имя
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="Ваше имя"
                  className="w-full px-5 py-4 bg-cream border border-charcoal/15 rounded-xl 
                    focus:outline-none focus:ring-2 focus:ring-terracotta focus:border-transparent
                    transition-all placeholder:text-charcoal/40"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-charcoal/80 mb-2">
                  Телефон
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  placeholder="+7 (___) ___-__-__"
                  className="w-full px-5 py-4 bg-cream border border-charcoal/15 rounded-xl 
                    focus:outline-none focus:ring-2 focus:ring-terracotta focus:border-transparent
                    transition-all placeholder:text-charcoal/40"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-charcoal/80 mb-2">
                  Особые пожелания <span className="text-charcoal/40">(необязательно)</span>
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  placeholder="Высокий стул для ребёнка, аллергии, повод..."
                  className="w-full px-5 py-4 bg-cream border border-charcoal/15 rounded-xl 
                    focus:outline-none focus:ring-2 focus:ring-terracotta focus:border-transparent
                    transition-all placeholder:text-charcoal/40 resize-none"
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-terracotta text-white py-4 rounded-full font-medium text-lg
                  hover:bg-sienna transition-colors shadow-lg hover:shadow-xl"
              >
                Забронировать
              </motion.button>

              <p className="text-center text-sm text-charcoal/60">
                Бесплатно · Без предоплаты · Отмена за 2 часа
              </p>
            </form>
          </motion.div>

          {/* Delivery Section */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={sectionVariants}
            className="flex flex-col justify-center"
          >
            {/* Hand-drawn arrow with script */}
            <div className="flex items-center gap-3 mb-6">
              <div className="hidden lg:block">
                <svg width="60" height="40" viewBox="0 0 60 40" className="text-terracotta">
                  <path
                    d="M5,20 Q30,5 55,20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="4,4"
                  />
                  <path
                    d="M48,15 L55,20 L48,25"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="font-script text-xl text-terracotta">или закажите домой</span>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl mb-6">
              {TEMPLATE_DATA.delivery.title}
            </h3>

            <ul className="space-y-4 mb-8">
              {TEMPLATE_DATA.delivery.bullets.map((bullet, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-sage/20 
                    flex items-center justify-center">
                    <Check className="w-4 h-4 text-sage" />
                  </span>
                  <span className="text-lg text-charcoal/80">{bullet}</span>
                </li>
              ))}
            </ul>

            <motion.a
              href={`https://wa.me/${TEMPLATE_DATA.contacts.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-3 bg-whatsapp text-white 
                py-4 px-8 rounded-full font-medium text-lg shadow-lg hover:shadow-xl 
                transition-all hover:brightness-110"
            >
              <MessageCircle className="w-6 h-6" />
              Заказать в WhatsApp
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
