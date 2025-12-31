import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import Header from '../components/Header'
import HowItWorks from '../sections/HowItWorks'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'
import { Phone, MessageSquare, Calendar, CheckCircle, Clock, FileText, Wrench, Handshake } from 'lucide-react'

const detailedSteps = [
  {
    icon: Phone,
    title: 'Contact Us',
    description: 'Reach out via phone, WhatsApp, or our contact form',
    details: [
      'Call us at +971 58 822 6035',
      'Message us on WhatsApp',
      'Fill out our online contact form',
      'Visit our office in Deira, Dubai',
    ],
    color: '#F97316',
  },
  {
    icon: MessageSquare,
    title: 'Get Free Estimate',
    description: 'We listen to your requirements and provide a transparent estimate',
    details: [
      'Initial consultation and assessment',
      'Detailed project discussion',
      'Transparent pricing with no hidden fees',
      'Written estimate provided',
    ],
    color: '#38BDF8',
  },
  {
    icon: Calendar,
    title: 'Schedule Visit',
    description: 'Book a convenient time for our experts to visit your location',
    details: [
      'Choose your preferred date and time',
      'On-site inspection and evaluation',
      'Final confirmation and planning',
      'Preparation for service delivery',
    ],
    color: '#F97316',
  },
  {
    icon: CheckCircle,
    title: 'Job Done',
    description: 'We deliver premium service with precision and care, ensuring satisfaction',
    details: [
      'Professional service execution',
      'Quality assurance check',
      'Clean-up and final inspection',
      'Follow-up to ensure satisfaction',
    ],
    color: '#38BDF8',
  },
]

const additionalInfo = [
  {
    icon: Clock,
    title: 'Quick Response',
    description: 'We respond to all inquiries within 2 hours during business hours.',
  },
  {
    icon: FileText,
    title: 'Clear Communication',
    description: 'Regular updates and clear communication throughout the project.',
  },
  {
    icon: Wrench,
    title: 'Expert Service',
    description: 'Skilled technicians using professional tools and quality materials.',
  },
  {
    icon: Handshake,
    title: 'Satisfaction Guarantee',
    description: 'We guarantee our work and ensure you\'re completely satisfied.',
  },
]

export default function HowItWorksPage() {
  return (
    <>
      <Helmet>
        <title>How It Works | MZ Technicals - Simple Service Process</title>
        <meta
          name="description"
          content="Our simple 4-step process: Contact Us, Get Free Estimate, Schedule Visit, Job Done. Professional technical services in Dubai made easy."
        />
        <meta
          name="keywords"
          content="how it works, service process Dubai, handyman service steps, technical service procedure Dubai"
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
                How It <span className="text-gradient">Works</span>
              </h1>
              <p className="text-xl md:text-2xl text-text-dark mb-8 leading-relaxed">
                Our simple 4-step process makes it easy to get the professional technical services you need in Dubai.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Main Process Section */}
        <HowItWorks />

        {/* Detailed Steps Section */}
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
                <span className="text-gradient">Detailed Process</span>
              </h2>
              <p className="text-xl text-text-dark max-w-2xl mx-auto">
                Learn more about what happens at each step of our service process
              </p>
            </motion.div>

            <div className="max-w-6xl mx-auto space-y-12">
              {detailedSteps.map((step, index) => {
                const Icon = step.icon
                return (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="glass-card p-8 md:p-12 rounded-2xl border border-white/10 hover:border-accent/50 transition-colors"
                  >
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                      <div className="flex-shrink-0">
                        <div className="relative">
                          <motion.div
                            className="absolute inset-0 rounded-full blur-2xl opacity-30"
                            style={{ backgroundColor: step.color }}
                          />
                          <div
                            className="relative p-6 rounded-full border-2"
                            style={{
                              borderColor: step.color,
                              backgroundColor: `${step.color}20`,
                            }}
                          >
                            <Icon className="w-12 h-12" style={{ color: step.color }} />
                          </div>
                          <div
                            className="absolute -top-2 -right-2 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg"
                            style={{ backgroundColor: step.color }}
                          >
                            {index + 1}
                          </div>
                        </div>
                      </div>
                      <div className="flex-grow">
                        <h3 className="text-3xl md:text-4xl font-bold mb-3 text-text">{step.title}</h3>
                        <p className="text-xl text-text-dark mb-6">{step.description}</p>
                        <ul className="space-y-3">
                          {step.details.map((detail, detailIndex) => (
                            <li key={detailIndex} className="flex items-start gap-3">
                              <CheckCircle
                                className="w-6 h-6 flex-shrink-0 mt-0.5"
                                style={{ color: step.color }}
                              />
                              <span className="text-text-dark">{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Additional Info Section */}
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
                <span className="text-gradient">Why Our Process Works</span>
              </h2>
              <p className="text-xl text-text-dark max-w-2xl mx-auto">
                Key aspects that make our service process efficient and reliable
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {additionalInfo.map((info, index) => {
                const Icon = info.icon
                return (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="glass-card p-8 rounded-2xl border border-white/10 text-center hover:border-accent/50 transition-colors"
                  >
                    <div className="mb-6 inline-block p-4 rounded-full bg-accent/20">
                      <Icon className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-text">{info.title}</h3>
                    <p className="text-text-dark">{info.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
