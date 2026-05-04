"use client"

import { motion } from "framer-motion"
import { Star, ArrowRight } from "lucide-react"
import Image from "next/image"
import { TEMPLATE_DATA } from "@/lib/template-data"

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.03,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  }

  const headline = TEMPLATE_DATA.hero.headline

  return (
    <section className="relative min-h-screen pt-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-10"
          >
            {/* Concept Tag */}
            <motion.p
              variants={itemVariants}
              className="font-script text-lg text-sage mb-4"
            >
              — {TEMPLATE_DATA.hero.conceptTag} —
            </motion.p>

            {/* Headline with letter stagger */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.1] mb-6">
              <motion.span initial="hidden" animate="visible" className="block">
                {headline.split("").map((char, i) => (
                  <motion.span
                    key={i}
                    custom={i}
                    variants={letterVariants}
                    className="inline-block"
                    style={{ whiteSpace: char === " " ? "pre" : "normal" }}
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.span>
              <motion.span
                variants={itemVariants}
                className="block italic text-terracotta mt-2"
              >
                {TEMPLATE_DATA.hero.headlineAccent}
              </motion.span>
            </h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl text-charcoal/80 max-w-lg mb-8 leading-relaxed"
            >
              {TEMPLATE_DATA.hero.subheadline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <motion.a
                href="#booking"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 bg-terracotta text-white 
                  px-8 py-4 rounded-full font-medium text-lg shadow-lg hover:shadow-xl 
                  hover:bg-sienna transition-all"
              >
                Забронировать стол
              </motion.a>
              <motion.a
                href="#menu"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 border-2 border-charcoal 
                  text-charcoal px-8 py-4 rounded-full font-medium text-lg 
                  hover:bg-charcoal hover:text-cream transition-all"
              >
                Посмотреть меню
              </motion.a>
            </motion.div>

            {/* Features Row */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4 text-charcoal/70"
            >
              <span className="inline-flex items-center gap-1">
                <Star className="w-5 h-5 text-terracotta fill-terracotta" />
                {TEMPLATE_DATA.hero.rating}
              </span>
              <span className="text-charcoal/30">·</span>
              <span>{TEMPLATE_DATA.hero.workingHours}</span>
              <span className="text-charcoal/30">·</span>
              <span>{TEMPLATE_DATA.hero.feature}</span>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: 2 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative hidden lg:block"
          >
            {/* Handwritten Note */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="absolute -top-4 right-8 z-20 font-script text-lg text-terracotta"
              style={{ transform: "rotate(-5deg)" }}
            >
              <span className="flex items-center gap-2">
                {TEMPLATE_DATA.hero.imageCaption}
                <ArrowRight className="w-5 h-5 rotate-45" />
              </span>
            </motion.div>

            {/* Main Image */}
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=800&fit=crop"
                alt="Фирменное блюдо"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Decorative blob behind image */}
            <div 
              className="absolute -z-10 -bottom-8 -left-8 w-full h-full bg-terracotta/20 blob-shape"
            />
          </motion.div>
        </div>
      </div>

      {/* Mobile Hero Image */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="lg:hidden px-4 pb-8"
      >
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl"
          style={{ transform: "rotate(1deg)" }}
        >
          <Image
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop"
            alt="Фирменное блюдо"
            fill
            className="object-cover"
            priority
          />
        </div>
      </motion.div>
    </section>
  )
}
