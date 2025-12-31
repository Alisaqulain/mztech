'use client'

import { motion } from 'framer-motion'
import { Wrench, Zap, Droplet, Paintbrush, Wind, Square } from 'lucide-react'

const services = [
  {
    icon: Wrench,
    title: 'Handyman Services',
    description: 'Complete home repair and maintenance solutions for all your needs.',
    features: ['General Repairs', 'Furniture Assembly', 'Mounting & Installation', 'Maintenance'],
  },
  {
    icon: Zap,
    title: 'Electrical Services',
    description: 'Professional electrical installations, repairs, and maintenance.',
    features: ['Wiring & Rewiring', 'Panel Upgrades', 'Lighting Installation', 'Safety Inspections'],
  },
  {
    icon: Droplet,
    title: 'Plumbing Services',
    description: 'Expert plumbing solutions for residential and commercial properties.',
    features: ['Leak Repairs', 'Pipe Installation', 'Fixture Installation', 'Drain Cleaning'],
  },
  {
    icon: Paintbrush,
    title: 'Painting Services',
    description: 'Interior and exterior painting with premium quality finishes.',
    features: ['Interior Painting', 'Exterior Painting', 'Wall Preparation', 'Color Consultation'],
  },
  {
    icon: Wind,
    title: 'AC Servicing',
    description: 'Complete AC maintenance, repair, and installation services.',
    features: ['AC Installation', 'Maintenance & Cleaning', 'Repairs', 'Refrigerant Recharge'],
  },
  {
    icon: Square,
    title: 'Tiling Services',
    description: 'Premium tiling and flooring solutions for any space.',
    features: ['Floor Tiling', 'Wall Tiling', 'Bathroom Tiling', 'Grouting & Sealing'],
  },
]

export default function ServicesGrid() {
  return (
    <section className="py-32 bg-dark relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">Our Services</span>
          </h1>
          <p className="text-xl text-metallic-light max-w-2xl mx-auto">
            Comprehensive technical solutions tailored to your needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="h-full glass rounded-2xl p-8 border border-white/10 hover:border-primary/50 transition-all duration-300 transform-gpu hover:scale-105">
                  <div className="mb-6">
                    <div className="p-4 bg-primary/20 rounded-xl group-hover:bg-primary/30 transition-colors inline-block">
                      <Icon className="w-10 h-10 text-primary" />
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold mb-3 text-white group-hover:text-primary transition-colors">
                    {service.title}
                  </h2>

                  <p className="text-metallic-light mb-6">
                    {service.description}
                  </p>

                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-metallic-light">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


