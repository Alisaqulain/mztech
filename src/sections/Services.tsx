import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Wind,
  Zap,
  Droplet,
  Paintbrush,
  Hammer,
  Wrench,
  ArrowRight,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const services = [
  {
    icon: Wind,
    title: 'AC Services',
    description: 'Professional AC installation, maintenance, and repair services for optimal cooling performance.',
    color: '#38BDF8',
    slug: 'ac-services',
    image: '/ac.jpeg',
  },
  {
    icon: Zap,
    title: 'Electrical Maintenance',
    description: 'Expert electrical services including wiring, panel upgrades, and safety inspections.',
    color: '#F97316',
    slug: 'electrical-maintenance',
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&q=80',
  },
  {
    icon: Droplet,
    title: 'Plumbing Services',
    description: 'Complete plumbing solutions for residential and commercial properties.',
    color: '#38BDF8',
    slug: 'plumbing-services',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&q=80',
  },
  {
    icon: Paintbrush,
    title: 'Painting Services',
    description: 'Interior and exterior painting services with premium quality finishes.',
    color: '#F97316',
    slug: 'painting-services',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&q=80',
  },
  {
    icon: Hammer,
    title: 'Carpentry Services',
    description: 'Custom carpentry and woodworking solutions tailored to your needs.',
    color: '#38BDF8',
    slug: 'carpentry-services',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&q=80',
  },
  {
    icon: Wrench,
    title: 'Handyman Services',
    description: 'Complete handyman services for all your home repair and maintenance needs.',
    color: '#F97316',
    slug: 'handyman-services',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&q=80',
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
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="group"
    >
      <Link to={`/services/${service.slug}`}>
        <div className="glass-card rounded-2xl overflow-hidden h-full border border-white/10 hover:border-accent/50 transition-all duration-300 cursor-pointer">
          {/* Service Image */}
          <div className="relative h-48 overflow-hidden">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent" />
            <div className="absolute top-4 right-4">
              <div
                className="p-3 rounded-full glass-card border-2"
                style={{ borderColor: service.color }}
              >
                <Icon className="w-6 h-6" style={{ color: service.color }} />
              </div>
            </div>
          </div>

          <div className="p-8">
            <h3 className="text-2xl font-bold mb-3 text-text-light group-hover:text-accent transition-colors">
              {service.title}
            </h3>

            <p className="text-text-dark mb-6">{service.description}</p>

            <motion.div
              className="inline-flex items-center gap-2 text-accent font-semibold group-hover:gap-3 transition-all"
              whileHover={{ x: 5 }}
            >
              Learn More
              <ArrowRight className="w-5 h-5" />
            </motion.div>
          </div>
        </div>
      </Link>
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
    <section id="services" ref={sectionRef} className="py-32 bg-primary relative overflow-hidden">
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
          <p className="text-xl text-text-dark max-w-2xl mx-auto">
            Comprehensive technical solutions tailored to your needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
