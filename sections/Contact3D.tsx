'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle } from 'lucide-react'
import { useAlert } from '@/components/ui/AlertProvider'

export default function Contact3D() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [focused, setFocused] = useState<string | null>(null)
  const { showAlert } = useAlert()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      showAlert('success', 'Thank you! Your message has been sent successfully.')
      setFormData({ name: '', email: '', phone: '', message: '' })
    }, 1500)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section className="min-h-screen py-32 bg-dark relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-4">
            <span className="text-gradient">Get In Touch</span>
          </h1>
          <p className="text-xl text-gray-light max-w-2xl mx-auto">
            We're here to help. Reach out and let's discuss your project.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card rounded-2xl p-8 border border-primary/30 relative overflow-hidden"
          >
            <div className="absolute inset-0 border-2 border-primary rounded-2xl opacity-20 blur-xl pointer-events-none" />
            
            <h2 className="text-3xl font-bold mb-6 text-white">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              {[
                { name: 'name', label: 'Name', type: 'text', placeholder: 'Your Name' },
                { name: 'email', label: 'Email', type: 'email', placeholder: 'your.email@example.com' },
                { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+1 (234) 567-890' },
              ].map((field) => (
                <div key={field.name} className="relative">
                  <motion.label
                    htmlFor={field.name}
                    className={`absolute left-4 transition-all duration-300 ${
                      focused === field.name || formData[field.name as keyof typeof formData]
                        ? 'top-2 text-xs text-primary'
                        : 'top-4 text-sm text-gray-light'
                    }`}
                  >
                    {field.label}
                  </motion.label>
                  <input
                    type={field.type}
                    id={field.name}
                    name={field.name}
                    value={formData[field.name as keyof typeof formData]}
                    onChange={handleChange}
                    onFocus={() => setFocused(field.name)}
                    onBlur={() => setFocused(null)}
                    required
                    className="w-full px-4 pt-6 pb-2 bg-dark-light border border-primary/30 rounded-lg text-white placeholder-transparent focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder={field.placeholder}
                  />
                </div>
              ))}

              <div className="relative">
                <motion.label
                  htmlFor="message"
                  className={`absolute left-4 transition-all duration-300 ${
                    focused === 'message' || formData.message
                      ? 'top-2 text-xs text-primary'
                      : 'top-4 text-sm text-gray-light'
                  }`}
                >
                  Message
                </motion.label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                  required
                  rows={5}
                  className="w-full px-4 pt-6 pb-2 bg-dark-light border border-primary/30 rounded-lg text-white placeholder-transparent focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-8 py-4 bg-primary text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-primary-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed pulse-glow"
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      <Send className="w-5 h-5" />
                    </motion.div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="glass-card rounded-2xl p-8 border border-white/10 space-y-6">
              {[
                { icon: Phone, title: 'Phone', content: '+1 (234) 567-890', href: 'tel:+1234567890' },
                { icon: Mail, title: 'Email', content: 'info@mztechnicals.com', href: 'mailto:info@mztechnicals.com' },
                { icon: MapPin, title: 'Location', content: 'Your Location Address', href: null },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="p-3 bg-primary/20 rounded-lg border border-primary/30">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
                      {item.href ? (
                        <a href={item.href} className="text-gray-light hover:text-primary transition-colors">
                          {item.content}
                        </a>
                      ) : (
                        <p className="text-gray-light">{item.content}</p>
                      )}
                    </div>
                  </div>
                )
              })}

              <div className="pt-6 border-t border-white/10">
                <motion.a
                  href="https://wa.me/1234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full px-6 py-3 bg-[#25D366] text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#20BA5A] transition-colors pulse-glow"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Us
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
