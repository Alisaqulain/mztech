import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, Users, Clock } from 'lucide-react'

const stats = [
  { icon: Clock, value: 10, suffix: '+', label: 'Years of Experience', color: '#F97316' },
  { icon: Users, value: 1000, suffix: '+', label: 'Happy Clients', color: '#38BDF8' },
  { icon: Award, value: 500, suffix: '+', label: 'Completed Projects', color: '#F97316' },
]

function useCountUp(end: number, start: boolean): number {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return

    let startTime: number | null = null
    const duration = 2000

    const animate = (currentTime: number) => {
      if (startTime === null) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentCount = Math.floor(end * easeOutQuart)

      setCount(currentCount)

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }

    requestAnimationFrame(animate)
  }, [end, start])

  return count
}

function StatCard({ stat, index, isInView }: { stat: typeof stats[0]; index: number; isInView: boolean }) {
  const count = useCountUp(stat.value, isInView)
  const Icon = stat.icon

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center group"
    >
      <div className="relative mb-6 inline-block">
        <motion.div
          className="absolute inset-0 rounded-full blur-2xl"
          style={{ backgroundColor: stat.color }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div
          className="relative p-6 glass-card rounded-full border-2 transition-colors group-hover:border-accent"
          style={{ borderColor: `${stat.color}50` }}
        >
          <Icon className="w-12 h-12" style={{ color: stat.color }} />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 + index * 0.1 }}
        className="mb-2"
      >
        <span className="text-5xl md:text-6xl font-black text-gradient">
          {count}
          {stat.suffix}
        </span>
      </motion.div>

      <p className="text-text-dark text-lg font-medium">{stat.label}</p>
    </motion.div>
  )
}

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section id="why-us" ref={sectionRef} className="py-40 bg-primary-light relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-4">
            <span className="text-gradient">Why Choose Us</span>
          </h2>
          <p className="text-xl text-text-dark max-w-2xl mx-auto">
            Trust, strength, technology, and precision in every project
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  )
}


