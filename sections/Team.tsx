'use client'

import { motion } from 'framer-motion'
import { Users, Award, Target } from 'lucide-react'

const values = [
  {
    icon: Target,
    title: 'Precision',
    description: 'Every project executed with meticulous attention to detail',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'Committed to delivering the highest quality workmanship',
  },
  {
    icon: Users,
    title: 'Trust',
    description: 'Building lasting relationships through reliability and integrity',
  },
]

export default function Team() {
  return (
    <section className="py-32 bg-dark-light relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-4">
            <span className="text-gradient">Our Values</span>
          </h2>
          <p className="text-xl text-gray-light max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="mb-6 inline-block">
                  <div className="p-6 bg-primary/20 rounded-full border-2 border-primary/50">
                    <Icon className="w-10 h-10 text-primary" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{value.title}</h3>
                <p className="text-gray-light">{value.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

