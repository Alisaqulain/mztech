'use client'

import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, MessageSquare, Calendar, CheckCircle } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const steps = [
  {
    icon: Phone,
    title: 'Contact Us',
    description: 'Reach out via phone, WhatsApp, or our contact form',
  },
  {
    icon: MessageSquare,
    title: 'Discuss Your Needs',
    description: 'We listen to your requirements and provide expert advice',
  },
  {
    icon: Calendar,
    title: 'Schedule Service',
    description: 'Book a convenient time that works for you',
  },
  {
    icon: CheckCircle,
    title: 'Get It Done',
    description: 'We deliver premium service with precision and care',
  },
]

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  useEffect(() => {
    if (!isInView) return

    const steps = sectionRef.current?.querySelectorAll('.step-item')
    if (steps) {
      steps.forEach((step, index) => {
        gsap.fromTo(
          step,
          {
            opacity: 0,
            x: index % 2 === 0 ? -100 : 100,
            scale: 0.8,
          },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.8,
            delay: index * 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 80%',
            },
          }
        )
      })
    }
  }, [isInView])

  return (
    <section ref={sectionRef} className="py-32 bg-dark-light relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-4">
            <span className="text-gradient">How It Works</span>
          </h2>
          <p className="text-xl text-gray-light max-w-2xl mx-auto">
            Simple steps to get your project started
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary/50 to-primary transform -translate-y-1/2 opacity-20" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.title}
                  className="step-item relative"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="relative z-10 text-center">
                    <div className="mb-6 inline-block relative">
                      <motion.div
                        className="absolute inset-0 bg-primary/30 blur-2xl rounded-full"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                      />
                      <div className="relative p-6 glass-card rounded-full border-2 border-primary/50 hover:border-primary transition-colors">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm pulse-glow">
                        {index + 1}
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-3 text-white">
                      {step.title}
                    </h3>
                    
                    <p className="text-gray-light">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
