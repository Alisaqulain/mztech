import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Instagram } from 'lucide-react'

const services = [
  { name: 'AC Services', slug: 'ac-services' },
  { name: 'Electrical Maintenance', slug: 'electrical-maintenance' },
  { name: 'Plumbing Services', slug: 'plumbing-services' },
  { name: 'Painting Services', slug: 'painting-services' },
  { name: 'Carpentry Services', slug: 'carpentry-services' },
  { name: 'Handyman Services', slug: 'handyman-services' },
]

export default function Footer() {
  return (
    <footer className="bg-primary-dark border-t border-white/10 py-12 relative">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 mb-4"
            >
              <img src="/logo.png" alt="MZ Technicals" className="w-12 h-12 object-contain" />
              <span className="text-2xl font-bold text-gradient">MZ Technicals</span>
            </motion.div>
            <p className="text-text-dark mb-4">
              Premium handyman and technical services in Dubai. Trust, strength, technology, and
              precision in every project.
            </p>
            <motion.a
              href="https://www.instagram.com/mztechnicalsofficals/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -2 }}
              className="inline-block p-2 glass-card rounded-lg hover:bg-accent/20 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5 text-text hover:text-accent transition-colors" />
            </motion.a>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-text">Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <a
                    href={`/services/${service.slug}`}
                    className="text-text-dark hover:text-accent transition-colors"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-text">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: 'Home', href: '/' },
                { name: 'Why Us', href: '/why-us' },
                { name: 'How It Works', href: '/how-it-works' },
                { name: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-text-dark hover:text-accent transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-text">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-text-dark">
                <Phone size={18} className="mt-1 flex-shrink-0" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+971588226035" className="hover:text-accent transition-colors">
                    +971 58 822 6035
                  </a>
                  <a href="tel:+971551093521" className="hover:text-accent transition-colors">
                    +971 55 109 3521
                  </a>
                  <a href="tel:+971559668865" className="hover:text-accent transition-colors">
                    +971 55 966 8865
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2 text-text-dark">
                <Mail size={18} className="mt-1 flex-shrink-0" />
                <a
                  href="mailto:Info@mztechnicals.com"
                  className="hover:text-accent transition-colors break-all"
                >
                  Info@mztechnicals.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-text-dark">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span className="text-sm">
                  KBH Business Center, Office S-1,
                  <br />
                  Arab Bank Building, Port Saeed,
                  <br />
                  Deira, Dubai
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center text-text-dark">
            <p>&copy; {new Date().getFullYear()} MZ Technicals. All rights reserved.</p>
            <p>
              Developed by{' '}
              <a
                href="http://devspheresolutions.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent-light transition-colors font-semibold"
              >
                DevsSphere Solutions
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
