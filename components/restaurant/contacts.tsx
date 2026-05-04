"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Clock, MessageCircle, Send } from "lucide-react"
import { TEMPLATE_DATA } from "@/lib/template-data"

export function Contacts() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  return (
    <section id="contacts" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={sectionVariants}
          >
            <h2 className="font-serif text-4xl sm:text-5xl mb-8">
              {TEMPLATE_DATA.contacts.heading}
            </h2>

            <div className="space-y-6 mb-8">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-terracotta" />
                </div>
                <div>
                  <p className="text-sm text-charcoal/60 mb-1">Адрес</p>
                  <p className="text-lg">{TEMPLATE_DATA.contacts.address}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-terracotta" />
                </div>
                <div>
                  <p className="text-sm text-charcoal/60 mb-1">Телефон</p>
                  <a 
                    href={`tel:${TEMPLATE_DATA.contacts.phone}`}
                    className="text-lg hover:text-terracotta transition-colors"
                  >
                    {TEMPLATE_DATA.contacts.phone}
                  </a>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-terracotta" />
                </div>
                <div>
                  <p className="text-sm text-charcoal/60 mb-1">Режим работы</p>
                  <p className="text-lg">{TEMPLATE_DATA.contacts.workingHours}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <motion.a
                href={`https://wa.me/${TEMPLATE_DATA.contacts.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 bg-whatsapp text-white 
                  py-3.5 px-6 rounded-full font-medium shadow-md hover:shadow-lg transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                Написать в WhatsApp
              </motion.a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a
                href={`https://t.me/${TEMPLATE_DATA.contacts.telegram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-terracotta/10 flex items-center justify-center
                  hover:bg-terracotta hover:text-white transition-colors group"
                aria-label="Telegram"
              >
                <Send className="w-5 h-5 text-terracotta group-hover:text-white transition-colors" />
              </a>
              <a
                href={`https://instagram.com/${TEMPLATE_DATA.contacts.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-terracotta/10 flex items-center justify-center
                  hover:bg-terracotta hover:text-white transition-colors group"
                aria-label="Instagram"
              >
                <svg 
                  className="w-5 h-5 text-terracotta group-hover:text-white transition-colors" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={sectionVariants}
            className="relative"
          >
            <div className="relative aspect-square lg:aspect-auto lg:h-full min-h-[400px] rounded-2xl overflow-hidden bg-beige">
              {/* ЗАМЕНИТЬ: Вставьте iframe Google Maps или используйте статичную карту */}
              {TEMPLATE_DATA.contacts.mapEmbed ? (
                <iframe
                  src={TEMPLATE_DATA.contacts.mapEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Карта"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-terracotta/30 mx-auto mb-4" />
                    <p className="font-script text-2xl text-charcoal/40">Карта</p>
                    <p className="text-sm text-charcoal/40 mt-2">
                      Вставьте URL Google Maps в TEMPLATE_DATA
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
