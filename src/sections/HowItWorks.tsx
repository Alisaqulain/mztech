import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, FileText, Calendar, CheckCircle } from 'lucide-react'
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
    color: '#F97316',
  },
  {
    icon: FileText,
    title: 'Get Free Estimate',
    description: 'We provide a detailed quote with no hidden charges',
    color: '#38BDF8',
  },
  {
    icon: Calendar,
    title: 'Schedule Visit',
    description: 'Book a convenient time for our team to visit your location',
    color: '#F97316',
  },
  {
    icon: CheckCircle,
    title: 'Job Done',
    description: 'We deliver premium service with precision and care',
    color: '#38BDF8',
  },
]

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  useEffect(() => {
    if (!isInView || !timelineRef.current) return

    const stepElements = timelineRef.current.querySelectorAll('.step-item')

    stepElements.forEach((step, index) => {
      gsap.fromTo(
        step,
        {
          opacity: 0,
          scale: 0.8,
          y: 50,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          delay: index * 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: step,
            start: 'top 85%',
          },
        }
      )
    })
  }, [isInView])

  return (
    <section id="how-it-works" ref={sectionRef} className="py-32 bg-primary relative overflow-hidden">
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
          <p className="text-xl text-text-dark max-w-2xl mx-auto">
            Simple steps to get your project started
          </p>
        </motion.div>

        {/* Desktop: Horizontal Timeline */}
        <div className="hidden lg:block">
          <div ref={timelineRef} className="relative max-w-6xl mx-auto">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-accent via-secondary to-accent transform -translate-y-1/2 opacity-20" />

            <div className="grid grid-cols-4 gap-8 relative z-10">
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
                          className="absolute inset-0 bg-accent/30 blur-2xl rounded-full"
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.6, 0.3],
                          }}
                          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        />
                        <div
                          className="relative p-6 glass-card rounded-full border-2 hover:border-accent transition-colors"
                          style={{ borderColor: `${step.color}50` }}
                        >
                          <Icon className="w-8 h-8" style={{ color: step.color }} />
                        </div>
                        <div
                          className="absolute -top-2 -right-2 w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-bold text-sm glow-accent"
                          style={{ backgroundColor: step.color }}
                        >
                          {index + 1}
                        </div>
                      </div>

                      <h3 className="text-xl font-bold mb-3 text-text">{step.title}</h3>
                      <p className="text-text-dark text-sm">{step.description}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Mobile: Vertical Timeline */}
        <div className="lg:hidden space-y-8 max-w-md mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.title}
                className="step-item relative"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex gap-6 items-start">
                  <div className="relative flex-shrink-0">
                    <motion.div
                      className="absolute inset-0 bg-accent/30 blur-2xl rounded-full"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.6, 0.3],
                      }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <div
                      className="relative p-4 glass-card rounded-full border-2"
                      style={{ borderColor: `${step.color}50` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: step.color }} />
                    </div>
                    <div
                      className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white font-bold text-xs glow-accent"
                      style={{ backgroundColor: step.color }}
                    >
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-xl font-bold mb-2 text-text">{step.title}</h3>
                    <p className="text-text-dark">{step.description}</p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-gradient-to-b from-accent to-secondary opacity-30" />
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
