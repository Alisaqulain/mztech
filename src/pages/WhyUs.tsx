import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import Header from '../components/Header'
import WhyChooseUs from '../sections/WhyChooseUs'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'
import { Shield, Clock, Award, Users, Zap, CheckCircle } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Licensed & Insured',
    description: 'We are fully licensed and insured, giving you peace of mind with every project we undertake.',
    color: '#38BDF8',
  },
  {
    icon: Clock,
    title: '24/7 Availability',
    description: 'Emergency services available around the clock. We understand that problems don\'t wait for business hours.',
    color: '#F97316',
  },
  {
    icon: Award,
    title: 'Quality Guaranteed',
    description: 'We stand behind our work with comprehensive warranties and quality guarantees on all services.',
    color: '#38BDF8',
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Our skilled technicians have years of experience and undergo continuous training to stay current.',
    color: '#F97316',
  },
  {
    icon: Zap,
    title: 'Fast Response',
    description: 'Quick response times and efficient service delivery. We respect your time and schedule.',
    color: '#38BDF8',
  },
  {
    icon: CheckCircle,
    title: 'Satisfaction Guaranteed',
    description: 'Your satisfaction is our priority. We work until you\'re completely happy with the results.',
    color: '#F97316',
  },
]

const values = [
  {
    title: 'Trust',
    description: 'Building lasting relationships through transparency, honesty, and reliable service delivery.',
  },
  {
    title: 'Strength',
    description: 'Robust solutions and durable workmanship that stand the test of time.',
  },
  {
    title: 'Technology',
    description: 'Utilizing modern tools and techniques for efficient, high-quality results.',
  },
  {
    title: 'Precision',
    description: 'Attention to detail and meticulous craftsmanship in every project we undertake.',
  },
]

export default function WhyUs() {
  return (
    <>
      <Helmet>
        <title>Why Choose MZ Technicals | Premium Handyman Services Dubai</title>
        <meta
          name="description"
          content="Trust, strength, technology, and precision. Discover why thousands of clients in Dubai choose MZ Technicals for their handyman and technical service needs."
        />
        <meta
          name="keywords"
          content="why choose MZ Technicals, best handyman Dubai, reliable technical services Dubai, experienced technicians Dubai"
        />
      </Helmet>

      <Header />
      <main className="min-h-screen bg-primary">
        {/* Hero Section */}
        <section className="pt-32 pb-20 bg-gradient-to-b from-primary to-primary-dark relative overflow-hidden">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-4xl mx-auto"
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 text-text">
                Why Choose <span className="text-gradient">MZ Technicals</span>
              </h1>
              <p className="text-xl md:text-2xl text-text-dark mb-8 leading-relaxed">
                Trust, strength, technology, and precision in every project. Serving Dubai with excellence since 2014.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <WhyChooseUs />

        {/* Features Section */}
        <section className="py-32 bg-primary relative overflow-hidden">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 text-text">
                <span className="text-gradient">What Sets Us Apart</span>
              </h2>
              <p className="text-xl text-text-dark max-w-2xl mx-auto">
                Key features that make us the preferred choice for technical services in Dubai
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="glass-card p-8 rounded-2xl border border-white/10 hover:border-accent/50 transition-colors group"
                  >
                    <div className="relative mb-6 inline-block">
                      <motion.div
                        className="absolute inset-0 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ backgroundColor: feature.color }}
                      />
                      <div
                        className="relative p-4 rounded-full"
                        style={{ backgroundColor: `${feature.color}20` }}
                      >
                        <Icon className="w-8 h-8" style={{ color: feature.color }} />
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-text group-hover:text-accent transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-text-dark leading-relaxed">{feature.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-32 bg-primary-light relative overflow-hidden">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 text-text">
                <span className="text-gradient">Our Core Values</span>
              </h2>
              <p className="text-xl text-text-dark max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card p-8 rounded-2xl border border-white/10 text-center hover:border-accent/50 transition-colors"
                >
                  <h3 className="text-3xl font-black mb-4 text-gradient">{value.title}</h3>
                  <p className="text-text-dark leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
