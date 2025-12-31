import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle, AlertCircle } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [focused, setFocused] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Create mailto link with form data
      const subject = encodeURIComponent(`Service Inquiry: ${formData.service}`)
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService: ${formData.service}\n\nMessage:\n${formData.message}`
      )
      
      // Open email client
      window.location.href = `mailto:Info@mztechnicals.com?subject=${subject}&body=${body}`
      
      // Simulate success (in production, you'd handle actual form submission)
      setTimeout(() => {
        setIsSubmitting(false)
        setSubmitStatus('success')
        setFormData({ name: '', email: '', phone: '', service: '', message: '' })
        setTimeout(() => setSubmitStatus('idle'), 5000)
      }, 1000)
    } catch (error) {
      setIsSubmitting(false)
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus('idle'), 5000)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="py-32 bg-primary-light relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-4">
            <span className="text-gradient">Get In Touch</span>
          </h2>
          <p className="text-xl text-text-dark max-w-2xl mx-auto">
            Contact us today for a free consultation and quote
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card rounded-2xl p-8 border border-white/10 relative overflow-hidden"
          >
            {submitStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 bg-accent/10 backdrop-blur-sm flex items-center justify-center z-10 rounded-2xl"
              >
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                  >
                    <CheckCircle className="w-16 h-16 text-accent mx-auto mb-4" />
                  </motion.div>
                  <p className="text-xl font-bold text-text">Thank you!</p>
                  <p className="text-text-dark">We'll get back to you soon.</p>
                </div>
              </motion.div>
            )}

            {submitStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 bg-red-500/10 backdrop-blur-sm flex items-center justify-center z-10 rounded-2xl"
              >
                <div className="text-center">
                  <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                  <p className="text-xl font-bold text-text">Error!</p>
                  <p className="text-text-dark">Please try again or contact us directly.</p>
                </div>
              </motion.div>
            )}

            <h3 className="text-3xl font-bold mb-6 text-text">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              {[
                { name: 'name', label: 'Name', type: 'text', placeholder: 'Your Name' },
                { name: 'email', label: 'Email', type: 'email', placeholder: 'your.email@example.com' },
                { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+971 XX XXX XXXX' },
              ].map((field) => (
                <div key={field.name} className="relative">
                  <motion.label
                    htmlFor={field.name}
                    className={`absolute left-4 transition-all duration-300 ${
                      focused === field.name || formData[field.name as keyof typeof formData]
                        ? 'top-2 text-xs text-accent'
                        : 'top-4 text-sm text-text-dark'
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
                    className="w-full px-4 pt-6 pb-2 bg-primary border border-white/10 rounded-lg text-text placeholder-transparent focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/50 transition-all"
                    placeholder={field.placeholder}
                  />
                </div>
              ))}

              <div className="relative">
                <label
                  htmlFor="service"
                  className={`absolute left-4 transition-all duration-300 ${
                    focused === 'service' || formData.service
                      ? 'top-2 text-xs text-accent'
                      : 'top-4 text-sm text-text-dark'
                  }`}
                >
                  Service
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  onFocus={() => setFocused('service')}
                  onBlur={() => setFocused(null)}
                  required
                  className="w-full px-4 pt-6 pb-2 bg-primary border border-white/10 rounded-lg text-text focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/50 transition-all appearance-none"
                >
                  <option value="">Select a service</option>
                  <option value="AC Service">AC Service</option>
                  <option value="Electrical Maintenance">Electrical Maintenance</option>
                  <option value="Plumbing Services">Plumbing Services</option>
                  <option value="Painting Services">Painting Services</option>
                  <option value="Carpentry Services">Carpentry Services</option>
                  <option value="Handyman Services">Handyman Services</option>
                </select>
              </div>

              <div className="relative">
                <motion.label
                  htmlFor="message"
                  className={`absolute left-4 transition-all duration-300 ${
                    focused === 'message' || formData.message
                      ? 'top-2 text-xs text-accent'
                      : 'top-4 text-sm text-text-dark'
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
                  className="w-full px-4 pt-6 pb-2 bg-primary border border-white/10 rounded-lg text-text placeholder-transparent focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/50 transition-all resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-8 py-4 bg-accent text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-accent-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed glow-accent"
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
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="glass-card rounded-2xl p-8 border border-white/10 space-y-6">
              {[
                {
                  icon: Phone,
                  title: 'Phone',
                  content: ['+971 58 822 6035', '+971 55 109 3521', '+971 55 966 8865'],
                  href: 'tel:+971588226035',
                },
                {
                  icon: Mail,
                  title: 'Email',
                  content: ['Info@mztechnicals.com'],
                  href: 'mailto:Info@mztechnicals.com',
                },
                {
                  icon: MapPin,
                  title: 'Location',
                  content: [
                    'KBH Business Center, Office S-1',
                    'Arab Bank Building, Port Saeed',
                    'Deira, Dubai',
                  ],
                  href: null,
                },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="p-3 bg-accent/20 rounded-lg border border-accent/30 flex-shrink-0">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-text mb-2">{item.title}</h3>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-text-dark hover:text-accent transition-colors block"
                        >
                          {item.content.map((line, i) => (
                            <span key={i}>
                              {line}
                              {i < item.content.length - 1 && <br />}
                            </span>
                          ))}
                        </a>
                      ) : (
                        <div className="text-text-dark">
                          {item.content.map((line, i) => (
                            <span key={i}>
                              {line}
                              {i < item.content.length - 1 && <br />}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}

              <div className="pt-6 border-t border-white/10">
                <motion.a
                  href="https://wa.me/971588226035?text=Hello!%20I%20need%20help%20with%20a%20service."
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full px-6 py-3 bg-[#25D366] text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#20BA5A] transition-colors glow-secondary"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Us
                </motion.a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="glass-card rounded-2xl overflow-hidden border border-white/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178509744315!2d55.2708!3d25.2048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f69c7b8c0c0c1%3A0x3e5f69c7b8c0c0c1!2sPort%20Saeed%2C%20Deira%2C%20Dubai!5e0!3m2!1sen!2sae!4v1234567890123!5m2!1sen!2sae"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
                title="MZ Technicals Location"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
