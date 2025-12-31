'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-dark-light border-t border-white/10 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 mb-4"
            >
              <Image
                src="/logo.png"
                alt="MZ Technicals"
                width={50}
                height={50}
                className="object-contain"
              />
              <h3 className="text-2xl font-bold text-gradient">MZ Technicals</h3>
            </motion.div>
            <p className="text-gray-light">
              Premium handyman and technical services with trust, strength, technology, and precision.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: '/', label: 'Home' },
                { href: '/services', label: 'Services' },
                { href: '/about', label: 'About' },
                { href: '/contact', label: 'Contact' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-gray-light hover:text-primary transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-light">
                <Phone size={18} />
                <a href="tel:+1234567890" className="hover:text-primary transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-2 text-gray-light">
                <Mail size={18} />
                <a href="mailto:info@mztechnicals.com" className="hover:text-primary transition-colors">
                  info@mztechnicals.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-gray-light">
                <MapPin size={18} />
                <span>Your Location</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-light">
          <p>&copy; {new Date().getFullYear()} MZ Technicals. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

