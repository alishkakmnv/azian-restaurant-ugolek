"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"
import { TEMPLATE_DATA } from "@/lib/template-data"

export function Reviews() {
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

  const rotations = [-2, 0, 2]

  return (
    <section id="reviews" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl mb-3">
            {TEMPLATE_DATA.reviews.heading}
          </h2>
          <p className="font-script text-lg text-sage">
            — {TEMPLATE_DATA.reviews.subtitle} —
          </p>
        </motion.div>

        {/* Review Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {TEMPLATE_DATA.reviews.items.map((review, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="bg-beige rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow"
              style={{ transform: `rotate(${rotations[index]}deg)` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-terracotta fill-terracotta"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="font-serif italic text-lg text-charcoal/90 mb-6 leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-terracotta/20 flex items-center justify-center">
                  <span className="font-serif text-terracotta font-medium">
                    {review.initials}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-charcoal">{review.name}</p>
                  <p className="text-sm text-charcoal/60">{review.detail}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
