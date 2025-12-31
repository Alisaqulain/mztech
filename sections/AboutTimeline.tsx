'use client'

import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { Calendar, Award, Users, Target } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const timeline = [
  {
    year: '2014',
    title: 'Foundation',
    description: 'MZ Technicals was founded with a vision to provide premium technical services.',
    icon: Calendar,
  },
  {
    year: '2016',
    title: 'Expansion',
    description: 'Expanded services to include electrical, plumbing, and AC servicing.',
    icon: Target,
  },
  {
    year: '2019',
    title: 'Recognition',
    description: 'Received industry recognition for excellence in service delivery.',
    icon: Award,
  },
  {
    year: '2024',
    title: 'Innovation',
    description: 'Leading the industry with technology-driven solutions and precision.',
    icon: Users,
  },
]

export default function AboutTimeline() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  useEffect(() => {
    if (!isInView) return

    const items = sectionRef.current?.querySelectorAll('.timeline-item')
    if (items) {
      items.forEach((item, index) => {
        gsap.fromTo(
          item,
          {
            opacity: 0,
            y: 100,
            scale: 0.8,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            delay: index * 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
            },
          }
        )
      })
    }
  }, [isInView])

  return (
    <section ref={sectionRef} className="py-32 bg-dark relative overflow-hidden min-h-screen">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-4">
            <span className="text-gradient">Our Journey</span>
          </h1>
          <p className="text-xl text-gray-light max-w-2xl mx-auto">
            Building trust through excellence, one project at a time
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-primary transform -translate-x-1/2" />

          <div className="space-y-16">
            {timeline.map((item, index) => {
              const Icon = item.icon
              const isEven = index % 2 === 0

              return (
                <motion.div
                  key={item.year}
                  className={`timeline-item relative flex items-center gap-8 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {/* Timeline Node */}
                  <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 z-10">
                    <div className="relative">
                      <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full w-16 h-16" />
                      <div className="relative w-12 h-12 bg-primary rounded-full flex items-center justify-center border-4 border-dark">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className={`flex-1 ${isEven ? 'md:text-right' : 'md:text-left'} md:w-1/2`}>
                    <div className="glass rounded-2xl p-8 border border-white/10 hover:border-primary/50 transition-all">
                      <div className="mb-4 inline-block">
                        <div className="p-3 bg-primary/20 rounded-lg border border-primary/30">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                      </div>
                      
                      <div className="text-primary font-bold text-lg mb-2">{item.year}</div>
                      <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                      <p className="text-gray-light">{item.description}</p>
                    </div>
                  </div>

                  {/* Spacer for alignment */}
                  <div className="hidden md:block flex-1 md:w-1/2" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

