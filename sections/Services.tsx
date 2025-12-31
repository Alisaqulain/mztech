'use client'

import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Wrench, Zap, Droplet, Paintbrush, Wind, Square, ArrowRight } from 'lucide-react'
import { serviceImages } from '@/lib/utils/images'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const services = [
  {
    icon: Wrench,
    title: 'Handyman',
    description: 'Complete home repair and maintenance solutions for all your needs',
    image: serviceImages.handyman,
    slug: 'handyman',
  },
  {
    icon: Zap,
    title: 'Electrical',
    description: 'Professional electrical installations, repairs, and safety inspections',
    image: serviceImages.electrical,
    slug: 'electrical',
  },
  {
    icon: Droplet,
    title: 'Plumbing',
    description: 'Expert plumbing services and installations for residential and commercial',
    image: serviceImages.plumbing,
    slug: 'plumbing',
  },
  {
    icon: Paintbrush,
    title: 'Painting',
    description: 'Interior and exterior painting services with premium quality finishes',
    image: serviceImages.painting,
    slug: 'painting',
  },
  {
    icon: Wind,
    title: 'AC Servicing',
    description: 'AC maintenance, repair, and installation services for optimal performance',
    image: serviceImages.ac,
    slug: 'ac',
  },
  {
    icon: Square,
    title: 'Tiling',
    description: 'Premium tiling and flooring solutions for any space and style',
    image: serviceImages.tiling,
    slug: 'tiling',
  },
]

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, margin: '-100px' })
  const Icon = service.icon

  useEffect(() => {
    if (isInView && cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 100, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          delay: index * 0.1,
          ease: 'power3.out',
        }
      )
    }
  }, [isInView, index])

  return (
    <motion.div
      ref={cardRef}
      whileHover={{ y: -10 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="group relative h-full"
    >
      <div className="glass-card rounded-2xl overflow-hidden h-full flex flex-col border border-white/10 hover:border-primary/50 transition-all duration-300">
        {/* Image Container */}
        <div className="relative h-64 overflow-hidden">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
          
          {/* Icon Overlay */}
          <div className="absolute top-4 right-4 p-3 bg-primary/90 rounded-full backdrop-blur-sm">
            <Icon className="w-6 h-6 text-white" />
          </div>

          {/* Hover Glow Effect */}
          <motion.div
            className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300"
            initial={false}
          />
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-primary transition-colors">
            {service.title}
          </h3>
          
          <p className="text-gray-light mb-6 flex-1">
            {service.description}
          </p>
          
          <Link
            href={`/services#${service.slug}`}
            className="text-primary font-semibold hover:text-primary-light transition-colors inline-flex items-center gap-2 group/link"
          >
            Learn More
            <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  useEffect(() => {
    if (isInView && titleRef.current) {
      const text = titleRef.current.textContent || ''
      titleRef.current.innerHTML = ''
      
      text.split('').forEach((char, i) => {
        const span = document.createElement('span')
        span.textContent = char === ' ' ? '\u00A0' : char
        span.style.display = 'inline-block'
        span.style.opacity = '0'
        span.style.transform = 'translateY(30px)'
        titleRef.current?.appendChild(span)

        gsap.to(span, {
          opacity: 1,
          y: 0,
          duration: 0.3,
          delay: i * 0.03,
          ease: 'power2.out',
        })
      })
    }
  }, [isInView])

  return (
    <section ref={sectionRef} className="py-32 bg-dark relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 ref={titleRef} className="text-5xl md:text-6xl lg:text-7xl font-black mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-light max-w-2xl mx-auto">
            Comprehensive technical solutions tailored to your needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
