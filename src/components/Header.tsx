import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/', label: 'Services', hash: '#services', hasDropdown: true },
  { href: '/why-us', label: 'Why Us' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/contact', label: 'Contact' },
]

const services = [
  { name: 'AC Services', slug: 'ac-services' },
  { name: 'Electrical Maintenance', slug: 'electrical-maintenance' },
  { name: 'Plumbing Services', slug: 'plumbing-services' },
  { name: 'Painting Services', slug: 'painting-services' },
  { name: 'Carpentry Services', slug: 'carpentry-services' },
  { name: 'Handyman Services', slug: 'handyman-services' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsServicesDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, hash?: string) => {
    e.preventDefault()
    
    // If it has a hash and we're on home page, scroll to section
    if (hash && location.pathname === '/') {
      setTimeout(() => {
        const element = document.querySelector(hash)
        if (element) {
          const headerOffset = 100
          const elementPosition = element.getBoundingClientRect().top
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth',
          })
        }
      }, 100)
    } else {
      // Navigate to the page
      navigate(href + (hash || ''))
      // If navigating to home with hash, wait and scroll
      if (href === '/' && hash) {
        setTimeout(() => {
          const element = document.querySelector(hash)
          if (element) {
            const headerOffset = 100
            const elementPosition = element.getBoundingClientRect().top
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth',
            })
          }
        }, 500)
      }
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass py-4' : 'py-6 bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-3 group"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <img src="/logo.png" alt="MZ Technicals" className="w-12 h-12 object-contain" />
          <span className="text-2xl font-bold text-gradient hidden sm:block">MZ Technicals</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <div key={item.label} className="relative" ref={item.hasDropdown ? dropdownRef : null}>
              {item.hasDropdown ? (
                <div
                  onMouseEnter={() => setIsServicesDropdownOpen(true)}
                  onMouseLeave={() => setIsServicesDropdownOpen(false)}
                >
                  <button className="text-text hover:text-accent transition-colors relative group flex items-center gap-1">
                    {item.label}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isServicesDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                    <motion.span
                      className="absolute bottom-0 left-0 h-0.5 bg-accent"
                      initial={{ width: 0 }}
                      whileHover={{ width: '100%' }}
                      transition={{ duration: 0.3 }}
                    />
                  </button>
                  <AnimatePresence>
                    {isServicesDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-64 glass-card rounded-xl border border-white/10 overflow-hidden shadow-2xl"
                      >
                        <div className="p-2">
                          {services.map((service) => (
                            <Link
                              key={service.slug}
                              to={`/services/${service.slug}`}
                              className="block px-4 py-3 text-text hover:text-accent hover:bg-accent/10 rounded-lg transition-colors"
                              onClick={() => setIsServicesDropdownOpen(false)}
                            >
                              {service.name}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  to={item.href + (item.hash || '')}
                  onClick={(e) => handleNavClick(e, item.href, item.hash)}
                  className={`text-text hover:text-accent transition-colors relative group ${
                    location.pathname === item.href ? 'text-accent' : ''
                  }`}
                >
                  {item.label}
                  <motion.span
                    className="absolute bottom-0 left-0 h-0.5 bg-accent"
                    initial={{ width: 0 }}
                    animate={{ width: location.pathname === item.href ? '100%' : 0 }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              )}
            </div>
          ))}
          <motion.a
            href="/contact"
            onClick={(e) => {
              e.preventDefault()
              navigate('/contact')
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-accent text-white rounded-lg font-semibold glow-accent hover:bg-accent-light transition-colors"
          >
            Book Service
          </motion.a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-text"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navItems.map((item) => (
                <div key={item.label}>
                  {item.hasDropdown ? (
                    <div>
                      <button
                        onClick={() => setIsServicesDropdownOpen(!isServicesDropdownOpen)}
                        className="w-full text-left text-text hover:text-accent transition-colors flex items-center justify-between"
                      >
                        {item.label}
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            isServicesDropdownOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {isServicesDropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pl-4 mt-2 space-y-2"
                          >
                            {services.map((service) => (
                              <Link
                                key={service.slug}
                                to={`/services/${service.slug}`}
                                className="block py-2 text-text-dark hover:text-accent transition-colors"
                                onClick={() => {
                                  setIsMobileMenuOpen(false)
                                  setIsServicesDropdownOpen(false)
                                }}
                              >
                                {service.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      to={item.href + (item.hash || '')}
                      onClick={(e) => handleNavClick(e, item.href, item.hash)}
                      className={`text-text hover:text-accent transition-colors block ${
                        location.pathname === item.href ? 'text-accent font-semibold' : ''
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              <motion.a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault()
                  navigate('/contact')
                  setIsMobileMenuOpen(false)
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-accent text-white rounded-lg font-semibold text-center glow-accent"
              >
                Book Service
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
