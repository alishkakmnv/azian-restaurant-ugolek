"use client"

import { motion } from "framer-motion"
import { Sparkles, Users, Calendar } from "lucide-react"
import { TEMPLATE_DATA } from "@/lib/template-data"

export function Events() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  }

  const icons = [Sparkles, Users, Calendar]

  return (
    <section id="events" className="py-20 lg:py-32 bg-beige paper-texture relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl">
            {TEMPLATE_DATA.events.heading}
          </h2>
        </motion.div>

        {/* Event Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {TEMPLATE_DATA.events.items.map((event, index) => {
            const Icon = icons[index]
            return (
              <motion.div
                key={index}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-cream rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-lg transition-all"
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-terracotta/10 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-terracotta" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-serif text-2xl mb-3">{event.title}</h3>
                <p className="text-charcoal/70 mb-4 leading-relaxed">{event.description}</p>
                
                {/* Price */}
                <p className="font-serif italic text-terracotta text-lg">
                  {event.price}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
