import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Wind, Zap, Droplet } from 'lucide-react'

const serviceHighlights = [
  {
    id: 'ac',
    label: 'AC Service',
    color: '#38BDF8',
    slug: 'ac-services',
    icon: Wind,
    image: '/ac.jpeg',
    description: 'Professional AC installation, maintenance, and repair services for optimal cooling performance in Dubai.',
  },
  {
    id: 'electrical',
    label: 'Electrical',
    color: '#F97316',
    slug: 'electrical-maintenance',
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Expert electrical services including wiring, panel upgrades, and safety inspections for your property.',
  },
  {
    id: 'plumbing',
    label: 'Plumbing',
    color: '#38BDF8',
    slug: 'plumbing-services',
    icon: Droplet,
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Complete plumbing solutions for residential and commercial properties with expert plumbers.',
  },
]

export default function Showcase3D() {
  const [selectedService, setSelectedService] = useState<string | null>('ac')
  const [imageError, setImageError] = useState<string | null>(null)

  const selectedServiceData = serviceHighlights.find((s) => s.id === selectedService) || serviceHighlights[0]

  // Fallback image if main image fails to load
  const getImageSrc = (serviceId: string) => {
    if (imageError === serviceId) {
      return 'https://via.placeholder.com/800x500/F8FAFC/F97316?text=Service+Image'
    }
    return serviceHighlights.find((s) => s.id === serviceId)?.image || ''
  }

  return (
    <section className="py-32 bg-primary-light relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-4">
            <span className="text-gradient">Our Services Showcase</span>
          </h2>
          <p className="text-xl text-text-dark max-w-2xl mx-auto">
            Explore our premium technical services with professional solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Main Image Display */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden glass-card"
          >
            <motion.img
              key={selectedService}
              src={getImageSrc(selectedService || 'ac')}
              alt={selectedServiceData.label}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="w-full h-full object-cover"
              loading="lazy"
              onError={() => setImageError(selectedService || 'ac')}
              onLoad={() => {
                if (imageError === selectedService) {
                  setImageError(null)
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-4 mb-4"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center bg-white border-2 shadow-lg"
                  style={{ borderColor: selectedServiceData.color }}
                >
                  <selectedServiceData.icon className="w-8 h-8" style={{ color: selectedServiceData.color }} />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-text mb-2">{selectedServiceData.label}</h3>
                  <p className="text-text-dark">{selectedServiceData.description}</p>
                </div>
              </motion.div>
              <Link to={`/services/${selectedServiceData.slug}`}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-accent text-white rounded-lg font-semibold hover:bg-accent-light transition-colors shadow-lg"
                >
                  Learn More →
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Service Selection Cards */}
          <div className="space-y-4">
            {serviceHighlights.map((service, index) => {
              const Icon = service.icon
              const isSelected = selectedService === service.id

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  onClick={() => setSelectedService(service.id)}
                  className={`glass-card p-6 rounded-xl cursor-pointer transition-all group relative overflow-hidden ${
                    isSelected
                      ? 'border-2 border-accent glow-accent'
                      : 'border border-white/10 hover:border-accent/50'
                  }`}
                >
                  {/* Background image preview */}
                  <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity">
                    <img
                      src={service.image}
                      alt={service.label}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.style.display = 'none'
                      }}
                    />
                  </div>

                  <Link to={`/services/${service.slug}`} className="relative z-10 block" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-14 h-14 rounded-full flex items-center justify-center transition-transform bg-white shadow-md ${
                            isSelected ? 'scale-110' : 'group-hover:scale-110'
                          }`}
                          style={{
                            border: `2px solid ${service.color}`,
                            backgroundColor: isSelected ? `${service.color}20` : `${service.color}20`,
                          }}
                        >
                          <Icon className="w-7 h-7" style={{ color: service.color }} />
                        </div>
                        <div>
                          <h3 className={`text-xl font-bold mb-1 transition-colors ${isSelected ? 'text-accent' : 'text-text'}`}>
                            {service.label}
                          </h3>
                          <p className="text-text-dark text-sm">{service.description}</p>
                        </div>
                      </div>
                      <motion.div
                        className={`text-accent transition-opacity ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                        whileHover={{ x: 5 }}
                      >
                        →
                      </motion.div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
