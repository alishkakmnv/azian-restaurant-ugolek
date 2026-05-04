"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus } from "lucide-react"
import Image from "next/image"
import { TEMPLATE_DATA } from "@/lib/template-data"

export function Menu() {
  const [activeCategory, setActiveCategory] = useState(TEMPLATE_DATA.menu.categories[0].id)

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.4,
        ease: "easeOut",
      },
    }),
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.2 },
    },
  }

  const items = TEMPLATE_DATA.menu.items[activeCategory] || []

  return (
    <section id="menu" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
          className="text-center mb-12"
        >
          <p className="font-script text-lg text-sage mb-2">— наша гастрономия —</p>
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl mb-4">Меню</h2>
          <p className="font-serif text-xl italic text-charcoal/70 max-w-2xl mx-auto">
            {TEMPLATE_DATA.menu.subtitle}
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex gap-3 overflow-x-auto pb-4 mb-12 hide-scrollbar justify-start md:justify-center"
        >
          {TEMPLATE_DATA.menu.categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative px-6 py-3 rounded-full font-medium whitespace-nowrap transition-colors ${
                activeCategory === category.id
                  ? "bg-terracotta text-white"
                  : "border-2 border-charcoal/30 text-charcoal hover:border-charcoal"
              }`}
            >
              {category.name}
              {activeCategory === category.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-terracotta rounded-full -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {items.map((item, index) => (
              <motion.div
                key={`${activeCategory}-${index}`}
                custom={index}
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={cardVariants}
                whileHover={{ y: -4 }}
                className="group"
              >
                {/* Image */}
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-4">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Card Content */}
                <div className="bg-beige rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="font-serif text-xl mb-2">{item.name}</h3>
                  <p className="text-sm italic text-charcoal/70 mb-4 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-serif italic text-terracotta text-lg">
                      {item.price} ₸/₽
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 rounded-full bg-terracotta/10 text-terracotta 
                        flex items-center justify-center hover:bg-terracotta hover:text-white 
                        transition-colors"
                      aria-label="Добавить в заказ"
                    >
                      <Plus className="w-5 h-5" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
