'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import Image from 'next/image'
import { testimonialAvatars } from '@/lib/utils/images'

const testimonials = [
  {
    name: 'John Smith',
    role: 'Homeowner',
    content: 'MZ Technicals provided exceptional service for our home renovation. Professional, timely, and precise work. Highly recommended!',
    rating: 5,
    avatar: testimonialAvatars[0],
  },
  {
    name: 'Sarah Johnson',
    role: 'Business Owner',
    content: 'Their electrical work is top-notch. They completed our office wiring project ahead of schedule with zero issues.',
    rating: 5,
    avatar: testimonialAvatars[1],
  },
  {
    name: 'Michael Chen',
    role: 'Property Manager',
    content: 'We use MZ Technicals for all our maintenance needs. Reliable, skilled, and always delivers quality work.',
    rating: 5,
    avatar: testimonialAvatars[2],
  },
  {
    name: 'Emily Davis',
    role: 'Homeowner',
    content: 'The AC servicing was excellent. Our unit is running perfectly now, and the team was very professional.',
    rating: 5,
    avatar: testimonialAvatars[3],
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout>()

  const next = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    intervalRef.current = setInterval(next, 5000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
      scale: 0.8,
    }),
  }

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
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-4">
            <span className="text-gradient">What Clients Say</span>
          </h2>
          <p className="text-xl text-gray-light max-w-2xl mx-auto">
            Trusted by hundreds of satisfied customers
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <div className="relative h-96">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                  scale: { duration: 0.3 },
                }}
                className="absolute inset-0 glass-card rounded-2xl p-8 md:p-12 border border-white/10"
              >
                <Quote className="w-12 h-12 text-primary/50 mb-6" />
                
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>

                <p className="text-xl md:text-2xl text-white mb-8 leading-relaxed">
                  "{testimonials[currentIndex].content}"
                </p>

                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary">
                    <Image
                      src={testimonials[currentIndex].avatar}
                      alt={testimonials[currentIndex].name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-white mb-1">
                      {testimonials[currentIndex].name}
                    </p>
                    <p className="text-gray-light">
                      {testimonials[currentIndex].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-3 glass-card rounded-full hover:bg-primary/20 transition-colors border border-white/10 hover:border-primary"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1)
                    setCurrentIndex(index)
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? 'bg-primary w-8' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-3 glass-card rounded-full hover:bg-primary/20 transition-colors border border-white/10 hover:border-primary"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
