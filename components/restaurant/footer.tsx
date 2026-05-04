"use client"

import { motion } from "framer-motion"
import { Send, MessageCircle } from "lucide-react"
import { TEMPLATE_DATA } from "@/lib/template-data"

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl italic text-terracotta mb-4 hand-drawn-underline inline-block">
              {TEMPLATE_DATA.brand.name}
            </h3>
            <p className="text-cream/70 leading-relaxed">
              {TEMPLATE_DATA.brand.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-medium text-lg mb-4">Навигация</h4>
            <ul className="space-y-3">
              {TEMPLATE_DATA.footer.links.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    className="text-cream/70 hover:text-terracotta transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-medium text-lg mb-4">Контакты</h4>
            <ul className="space-y-3 text-cream/70">
              <li>{TEMPLATE_DATA.contacts.address}</li>
              <li>
                <a 
                  href={`tel:${TEMPLATE_DATA.contacts.phone}`}
                  className="hover:text-terracotta transition-colors"
                >
                  {TEMPLATE_DATA.contacts.phone}
                </a>
              </li>
              <li>{TEMPLATE_DATA.contacts.workingHours}</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-medium text-lg mb-4">Соцсети</h4>
            <div className="flex items-center gap-3">
              <a
                href={`https://wa.me/${TEMPLATE_DATA.contacts.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center
                  hover:bg-whatsapp transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href={`https://t.me/${TEMPLATE_DATA.contacts.telegram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center
                  hover:bg-terracotta transition-colors"
                aria-label="Telegram"
              >
                <Send className="w-5 h-5" />
              </a>
              <a
                href={`https://instagram.com/${TEMPLATE_DATA.contacts.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center
                  hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500 transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-cream/10 text-center text-cream/50 text-sm">
          <p>&copy; {TEMPLATE_DATA.footer.copyright}. Все права защищены.</p>
        </div>
      </div>

      {/* Extra padding for mobile sticky CTA */}
      <div className="h-20 md:hidden" />
    </footer>
  )
}
