'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Phone, MessageCircle } from 'lucide-react'

export default function ServicesDetails() {
  return (
    <section className="py-32 bg-dark-light relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">Need More Information?</span>
          </h2>
          <p className="text-xl text-metallic-light mb-12">
            Contact us today to discuss your project requirements and get a free consultation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="tel:+1234567890"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-primary text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-primary-light transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </motion.a>
            <motion.a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass text-white rounded-lg font-semibold flex items-center justify-center gap-2 border border-white/20 hover:border-primary transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </motion.a>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass text-white rounded-lg font-semibold border border-white/20 hover:border-primary transition-colors"
            >
              Contact Form
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


