"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"
import Image from "next/image"
import { TEMPLATE_DATA } from "@/lib/template-data"

export function Chef() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  const imageVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  const contentVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut", delay: 0.2 },
    },
  }

  return (
    <section id="chef" className="py-20 lg:py-32 bg-cream paper-texture relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-[2fr_3fr] gap-12 lg:gap-20 items-center">
          {/* Left - Chef Photo */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={imageVariants}
            className="relative"
          >
            {/* Blob behind image */}
            <div className="absolute -z-10 -top-8 -left-8 w-[120%] h-[120%] bg-terracotta/15 blob-shape" />
            
            {/* Main Image */}
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src={TEMPLATE_DATA.chef.image}
                alt={TEMPLATE_DATA.chef.name}
                fill
                className="object-cover"
                loading="lazy"
              />
            </div>

            {/* Name overlay */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-4 -right-4 bg-cream px-6 py-3 rounded-xl shadow-lg"
              style={{ transform: "rotate(-3deg)" }}
            >
              <span className="font-script text-xl text-terracotta">
                — {TEMPLATE_DATA.chef.name}
              </span>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={contentVariants}
          >
            <p className="font-script text-lg text-sage mb-2">
              — {TEMPLATE_DATA.chef.label} —
            </p>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl mb-6">
              {TEMPLATE_DATA.chef.name}
            </h2>

            {/* Pull Quote */}
            <blockquote className="font-script text-2xl text-terracotta mb-8 leading-relaxed">
              &ldquo;{TEMPLATE_DATA.chef.quote}&rdquo;
            </blockquote>

            {/* Bio */}
            <div className="space-y-4 mb-8">
              {TEMPLATE_DATA.chef.bio.map((paragraph, index) => (
                <p key={index} className="text-lg text-charcoal/80 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Achievements */}
            <div className="flex flex-wrap items-center gap-4">
              {TEMPLATE_DATA.chef.achievements.map((achievement, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-2 text-charcoal/70"
                >
                  <Star className="w-5 h-5 text-terracotta fill-terracotta" />
                  {achievement}
                  {index < TEMPLATE_DATA.chef.achievements.length - 1 && (
                    <span className="ml-4 text-charcoal/30">·</span>
                  )}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
