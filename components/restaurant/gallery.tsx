"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { TEMPLATE_DATA } from "@/lib/template-data"

export function Gallery() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  }

  const zones = TEMPLATE_DATA.gallery.zones

  return (
    <section id="gallery" className="py-20 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
          className="text-center mb-12"
        >
          <p className="font-script text-lg text-sage mb-2">— наш ресторан изнутри —</p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl italic">
            {TEMPLATE_DATA.gallery.heading}
          </h2>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {/* Photo 1 - Large 2x2 */}
          <motion.div
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={imageVariants}
            className="col-span-2 row-span-2 relative group"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <Image
                src={zones[0].image}
                alt={zones[0].name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent 
                opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white 
                translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="font-script text-xl">{zones[0].name}</span>
              </div>
            </div>
          </motion.div>

          {/* Photo 2 - 1x1 */}
          <motion.div
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={imageVariants}
            className="relative group"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <Image
                src={zones[1].image}
                alt={zones[1].name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent 
                opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white 
                translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="font-script text-lg">{zones[1].name}</span>
              </div>
            </div>
          </motion.div>

          {/* Photo 3 - 1x2 Vertical */}
          <motion.div
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={imageVariants}
            className="row-span-2 relative group"
          >
            <div className="relative h-full min-h-[300px] rounded-2xl overflow-hidden">
              <Image
                src={zones[2].image}
                alt={zones[2].name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent 
                opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white 
                translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="font-script text-lg">{zones[2].name}</span>
              </div>
            </div>
          </motion.div>

          {/* Photo 4 - 1x1 */}
          <motion.div
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={imageVariants}
            className="relative group"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <Image
                src={zones[3].image}
                alt={zones[3].name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent 
                opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white 
                translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="font-script text-lg">{zones[3].name}</span>
              </div>
            </div>
          </motion.div>

          {/* Photo 5 - 2x1 Horizontal */}
          <motion.div
            custom={4}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={imageVariants}
            className="col-span-2 relative group"
          >
            <div className="relative aspect-[2/1] rounded-2xl overflow-hidden">
              <Image
                src={zones[4].image}
                alt={zones[4].name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent 
                opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white 
                translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="font-script text-lg">{zones[4].name}</span>
              </div>
            </div>
          </motion.div>

          {/* Photo 6 - 1x1 */}
          <motion.div
            custom={5}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={imageVariants}
            className="relative group"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <Image
                src={zones[5].image}
                alt={zones[5].name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent 
                opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white 
                translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="font-script text-lg">{zones[5].name}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
