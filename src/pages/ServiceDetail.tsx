import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { ArrowLeft, CheckCircle, Phone, MessageCircle } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'

interface ServiceSubSection {
  title: string
  description: string
}

interface ServiceData {
  title: string
  description: string
  icon: string
  image?: string
  benefits: string[]
  process: { step: string; description: string }[]
  keywords: string[]
  metaDescription: string
  subSections?: ServiceSubSection[]
}

const serviceData: Record<string, ServiceData> = {
  'ac-services': {
    title: 'AC Services',
    description: 'Professional AC installation, maintenance, and repair services in Dubai. We provide comprehensive cooling solutions for residential and commercial properties with expert technicians and quality service.',
    icon: '❄️',
    image: '/ac.jpeg',
    benefits: [
      'Expert AC installation and setup',
      'Regular maintenance for optimal performance',
      'Quick repair services',
      'Energy-efficient solutions',
      '24/7 emergency service',
      'Warranty on all services',
    ],
    process: [
      { step: 'Inspection', description: 'Our technicians inspect your AC system to identify issues' },
      { step: 'Quote', description: 'We provide a detailed quote with no hidden charges' },
      { step: 'Service', description: 'Professional service delivery with quality parts' },
      { step: 'Follow-up', description: 'We ensure your AC is working perfectly' },
    ],
    keywords: ['AC repair Dubai', 'AC maintenance Dubai', 'AC installation Dubai', 'cooling services Dubai', 'AC duct cleaning Dubai'],
    metaDescription: 'Professional AC services in Dubai. AC repair, installation, duct cleaning, and maintenance by expert technicians. Quick response, quality service, competitive prices.',
    subSections: [
      {
        title: 'AC Duct Cleaning',
        description: 'Professional AC duct cleaning services to improve air quality and system efficiency. We thoroughly clean all ducts, vents, and filters to ensure optimal airflow and remove dust, allergens, and contaminants.',
      },
      {
        title: 'AC Installation',
        description: 'Expert AC installation services for both residential and commercial properties. Our technicians ensure proper sizing, placement, and installation for maximum cooling efficiency and energy savings.',
      },
      {
        title: 'AC Repair',
        description: 'Quick and reliable AC repair services for all makes and models. We diagnose and fix issues including cooling problems, electrical faults, compressor issues, and refrigerant leaks.',
      },
    ],
  },
  'electrical-maintenance': {
    title: 'Electrical Maintenance',
    description: 'Expert electrical maintenance services in Dubai. From wiring and panel upgrades to safety inspections and repairs, we ensure your electrical systems are safe and efficient.',
    icon: '⚡',
    benefits: [
      'Licensed electricians',
      'Complete wiring solutions',
      'Panel upgrades and repairs',
      'Safety inspections',
      'Emergency electrical services',
      'Code-compliant installations',
    ],
    process: [
      { step: 'Assessment', description: 'Thorough inspection of your electrical system' },
      { step: 'Planning', description: 'Detailed plan and quote for the work needed' },
      { step: 'Execution', description: 'Professional installation or repair service' },
      { step: 'Testing', description: 'Complete testing to ensure safety and functionality' },
    ],
    keywords: ['electrical maintenance Dubai', 'electrician Dubai', 'electrical repair Dubai', 'wiring services Dubai'],
    metaDescription: 'Professional electrical maintenance services in Dubai. Licensed electricians for wiring, repairs, panel upgrades, and safety inspections.',
  },
  'plumbing-services': {
    title: 'Plumbing Services',
    description: 'Complete plumbing solutions for residential and commercial properties in Dubai. From leak repairs to complete installations, our expert plumbers deliver quality service.',
    icon: '🔧',
    benefits: [
      'Expert leak detection and repair',
      'Complete pipe installations',
      'Drain cleaning and unclogging',
      'Water heater services',
      'Bathroom and kitchen plumbing',
      'Emergency plumbing services',
    ],
    process: [
      { step: 'Diagnosis', description: 'Identify plumbing issues with advanced tools' },
      { step: 'Solution', description: 'Propose the best solution for your needs' },
      { step: 'Repair', description: 'Professional plumbing repair or installation' },
      { step: 'Verification', description: 'Test all systems to ensure proper function' },
    ],
    keywords: ['plumbing services Dubai', 'plumber Dubai', 'leak repair Dubai', 'drain cleaning Dubai', 'water tank cleaning Dubai'],
    metaDescription: 'Professional plumbing services in Dubai. Expert plumbers for leak repair, installations, drain cleaning, water tank cleaning, and all plumbing needs. Available 24/7.',
    subSections: [
      {
        title: 'Leakage Inspection',
        description: 'Advanced leak detection services using state-of-the-art equipment to identify hidden leaks in pipes, fixtures, and water systems. We locate issues quickly to prevent water damage and save on costly repairs.',
      },
      {
        title: 'Fixture Installation',
        description: 'Professional installation of all plumbing fixtures including sinks, faucets, toilets, showers, bathtubs, and water heaters. Expert installation ensures proper function and longevity.',
      },
      {
        title: 'Drainage Cleaning',
        description: 'Comprehensive drain cleaning services to remove blockages, debris, and buildup. We use professional equipment to clear clogs and restore proper water flow in all drainage systems.',
      },
      {
        title: 'Water Tank Cleaning',
        description: 'Thorough water tank cleaning and sanitization services. We clean and disinfect water storage tanks to ensure clean, safe drinking water and prevent contamination and bacteria growth.',
      },
    ],
  },
  'painting-services': {
    title: 'Painting Services',
    description: 'Interior and exterior painting services in Dubai with premium quality finishes. We transform your spaces with professional painting solutions and attention to detail.',
    icon: '🎨',
    benefits: [
      'Interior and exterior painting',
      'Premium quality paints',
      'Expert color consultation',
      'Surface preparation',
      'Clean and professional finish',
      'Warranty on all work',
    ],
    process: [
      { step: 'Consultation', description: 'Discuss your vision and color preferences' },
      { step: 'Preparation', description: 'Prepare surfaces for optimal paint adhesion' },
      { step: 'Painting', description: 'Professional application with quality tools' },
      { step: 'Final Touch', description: 'Clean up and final inspection' },
    ],
    keywords: ['painting services Dubai', 'house painting Dubai', 'interior painting Dubai', 'exterior painting Dubai', 'wallpaper installation Dubai'],
    metaDescription: 'Professional painting services in Dubai. Interior and exterior painting, furniture painting, office painting, and wallpaper installation with premium quality finishes.',
    subSections: [
      {
        title: 'Furniture Painting & Polishing',
        description: 'Expert furniture painting and polishing services to restore and transform your furniture. We use premium paints and finishes to give your furniture a new look while preserving its quality.',
      },
      {
        title: 'House Painting',
        description: 'Complete house painting services for both interior and exterior. We provide comprehensive painting solutions including surface preparation, primer application, and multiple coats for a lasting finish.',
      },
      {
        title: 'Office Painting',
        description: 'Professional office painting services to create a productive and appealing work environment. We work around your schedule to minimize disruption while transforming your office space.',
      },
      {
        title: 'Wallpaper Installation',
        description: 'Expert wallpaper installation services for residential and commercial spaces. We ensure proper alignment, smooth application, and professional finishing for beautiful wall coverings.',
      },
    ],
  },
  'carpentry-services': {
    title: 'Carpentry Services',
    description: 'Custom carpentry and woodworking solutions in Dubai. From furniture to custom installations, our skilled carpenters create quality woodwork for your space.',
    icon: '🪵',
    benefits: [
      'Custom furniture design and build',
      'Cabinet installation',
      'Wood repairs and restoration',
      'Custom shelving solutions',
      'Door and window frames',
      'Quality craftsmanship',
    ],
    process: [
      { step: 'Design', description: 'Create custom designs based on your requirements' },
      { step: 'Material Selection', description: 'Choose quality wood and materials' },
      { step: 'Construction', description: 'Skilled carpentry work in our workshop or on-site' },
      { step: 'Installation', description: 'Professional installation and finishing' },
    ],
    keywords: ['carpentry services Dubai', 'carpenter Dubai', 'custom furniture Dubai', 'woodwork Dubai', 'furniture assembly Dubai'],
    metaDescription: 'Professional carpentry services in Dubai. Custom furniture, furniture assembly, furniture repair, and woodwork by skilled carpenters. Quality craftsmanship guaranteed.',
    subSections: [
      {
        title: 'Custom Made Furniture',
        description: 'Bespoke furniture design and construction services tailored to your specific needs and space. Our skilled carpenters create unique, high-quality furniture pieces that perfectly fit your requirements.',
      },
      {
        title: 'Furniture Assembly',
        description: 'Professional furniture assembly services for all types of furniture including flat-pack, ready-to-assemble, and custom pieces. We ensure proper assembly and setup for immediate use.',
      },
      {
        title: 'Furniture Repair',
        description: 'Expert furniture repair and restoration services to extend the life of your furniture. We repair damage, restore finishes, and refurbish furniture to its original condition.',
      },
    ],
  },
  'handyman-services': {
    title: 'Handyman Services',
    description: 'Complete handyman services in Dubai for all your home repair and maintenance needs. One-stop solution for all repairs, installations, and maintenance tasks.',
    icon: '🔨',
    benefits: [
      'All-in-one repair service',
      'Quick response time',
      'Wide range of services',
      'Expert technicians',
      'Affordable pricing',
      'Satisfaction guaranteed',
    ],
    process: [
      { step: 'Request', description: 'Contact us with your repair or maintenance needs' },
      { step: 'Scheduling', description: 'Book a convenient time for service' },
      { step: 'Service', description: 'Expert handyman completes the work' },
      { step: 'Quality Check', description: 'We ensure everything meets our standards' },
    ],
    keywords: ['handyman services Dubai', 'handyman Dubai', 'home repairs Dubai', 'maintenance services Dubai'],
    metaDescription: 'Professional handyman services in Dubai. Complete home repairs and maintenance solutions. Expert technicians, quick response, affordable prices.',
  },
}

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>()
  const service = slug ? serviceData[slug] : null

  useEffect(() => {
    if (service) {
      window.scrollTo(0, 0)
    }
  }, [slug, service])

  if (!service) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-primary flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-text-light mb-4">Service Not Found</h1>
            <Link to="/" className="text-accent hover:text-accent-light">
              Return to Home
            </Link>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  const whatsappMessage = encodeURIComponent(`Hello! I'm interested in ${service.title} service.`)

  return (
    <>
      <Helmet>
        <title>{service.title} | MZ Technicals - Dubai</title>
        <meta name="description" content={service.metaDescription} />
        <meta name="keywords" content={service.keywords.join(', ')} />
        <meta property="og:title" content={`${service.title} | MZ Technicals`} />
        <meta property="og:description" content={service.metaDescription} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            serviceType: service.title,
            provider: {
              '@type': 'LocalBusiness',
              name: 'MZ Technicals',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'KBH Business Center, Office S-1, Arab Bank Building, Port Saeed',
                addressLocality: 'Deira',
                addressRegion: 'Dubai',
                addressCountry: 'AE',
              },
              telephone: '+971588226035',
              email: 'Info@mztechnicals.com',
            },
            areaServed: {
              '@type': 'City',
              name: 'Dubai',
            },
          })}
        </script>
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
            >
              <Link
                to="/#services"
                className="inline-flex items-center gap-2 text-text-dark hover:text-accent transition-colors mb-8"
              >
                <ArrowLeft className="w-5 h-5" />
                Back to Services
              </Link>

              <div className="max-w-4xl">
                {service.image && (
                  <div className="mb-8 rounded-2xl overflow-hidden shadow-xl">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-64 object-cover"
                      loading="eager"
                    />
                  </div>
                )}
                <div className="text-6xl mb-6">{service.icon}</div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 text-text">
                  {service.title}
                </h1>
                <p className="text-xl text-text-dark mb-8 leading-relaxed">{service.description}</p>

                <div className="flex flex-wrap gap-4">
                  <motion.a
                    href={`https://wa.me/971588226035?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-[#25D366] text-white rounded-lg font-semibold flex items-center gap-2 hover:bg-[#20BA5A] transition-colors shadow-lg"
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp Us
                  </motion.a>
                  <motion.a
                    href="tel:+971588226035"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-accent text-white rounded-lg font-semibold flex items-center gap-2 hover:bg-accent-light transition-colors shadow-lg"
                  >
                    <Phone className="w-5 h-5" />
                    Call Now
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Sub Sections */}
        {service.subSections && service.subSections.length > 0 && (
          <section className="py-20 bg-primary-light">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-12"
              >
                <h2 className="text-4xl md:text-5xl font-black mb-4 text-text">
                  <span className="text-gradient">Our {service.title} Include</span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {service.subSections.map((subSection, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="glass-card p-6 rounded-xl border border-white/10 hover:border-accent/50 transition-colors"
                  >
                    <CheckCircle className="w-6 h-6 text-accent mb-4" />
                    <h3 className="text-xl font-bold text-text mb-3">{subSection.title}</h3>
                    <p className="text-text-dark">{subSection.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Benefits Section */}
        <section className="py-20 bg-primary-light">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-black mb-4 text-text-light">
                <span className="text-gradient">Why Choose Our {service.title}</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card p-6 rounded-xl border border-white/10 hover:border-accent/50 transition-colors"
                >
                  <CheckCircle className="w-6 h-6 text-accent mb-4" />
                  <p className="text-text font-medium">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 bg-primary">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-black mb-4 text-text-light">
                <span className="text-gradient">Our Process</span>
              </h2>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {service.process.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="glass-card p-8 rounded-xl border border-white/10 relative"
                  >
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      {index + 1}
                    </div>
                    <h3 className="text-2xl font-bold text-text mb-3 mt-4">{item.step}</h3>
                    <p className="text-text-dark">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary-light">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto text-center glass-card p-12 rounded-2xl border border-white/10"
            >
              <h2 className="text-4xl md:text-5xl font-black mb-6 text-text">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-text-dark mb-8">
                Contact us today for a free consultation and quote on {service.title}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <motion.a
                  href={`https://wa.me/971588226035?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-[#25D366] text-white rounded-lg font-semibold flex items-center gap-2 hover:bg-[#20BA5A] transition-colors shadow-lg"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Us
                </motion.a>
                <motion.a
                  href="tel:+971588226035"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-accent text-white rounded-lg font-semibold flex items-center gap-2 hover:bg-accent-light transition-colors shadow-lg"
                >
                  <Phone className="w-5 h-5" />
                  Call +971 58 822 6035
                </motion.a>
                <motion.a
                  href="/contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 glass-card text-text rounded-lg font-semibold border border-white/20 hover:border-accent transition-colors"
                >
                  Fill Contact Form
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
