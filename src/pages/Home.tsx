import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import Header from '../components/Header'
import Hero from '../sections/Hero'
import Services from '../sections/Services'
import Showcase3D from '../sections/Showcase3D'
import Testimonials from '../sections/Testimonials'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'

export default function Home() {
  const location = useLocation()

  useEffect(() => {
    // Handle hash navigation on mount (for Services section)
    if (location.hash) {
      setTimeout(() => {
        const element = document.querySelector(location.hash)
        if (element) {
          const headerOffset = 100
          const elementPosition = element.getBoundingClientRect().top
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth',
          })
        }
      }, 500)
    }
  }, [location.hash])

  return (
    <>
      <Helmet>
        <title>MZ Technicals - Premium Handyman & Technical Services | Dubai</title>
        <meta
          name="description"
          content="Professional handyman services in Dubai. AC service, electrical maintenance, plumbing, painting, carpentry, and more. Trusted by 1000+ clients. Call +971 58 822 6035."
        />
        <meta
          name="keywords"
          content="handyman dubai, AC service dubai, electrical maintenance dubai, plumbing services dubai, painting services dubai, carpentry dubai, dubai handyman services, AC repair dubai"
        />
        <meta name="author" content="MZ Technicals" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://mztechnicals.com" />

        {/* Open Graph */}
        <meta property="og:title" content="MZ Technicals - Premium Handyman & Technical Services | Dubai" />
        <meta
          property="og:description"
          content="Professional handyman services in Dubai. AC service, electrical maintenance, plumbing, painting, carpentry, and more. Trusted by 1000+ clients."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mztechnicals.com" />
        <meta property="og:image" content="https://mztechnicals.com/logo.png" />
        <meta property="og:locale" content="en_AE" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="MZ Technicals - Premium Handyman & Technical Services" />
        <meta
          name="twitter:description"
          content="Professional handyman services in Dubai. AC service, electrical maintenance, plumbing, painting, carpentry, and more."
        />
        <meta name="twitter:image" content="https://mztechnicals.com/logo.png" />

        {/* Local Business Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            name: 'MZ Technicals',
            description: 'Premium handyman and technical services in Dubai',
            url: 'https://mztechnicals.com',
            telephone: '+971-58-822-6035',
            email: 'Info@mztechnicals.com',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'KBH Business Center, Office S-1, Arab Bank Building, Port Saeed',
              addressLocality: 'Deira',
              addressRegion: 'Dubai',
              postalCode: '',
              addressCountry: 'AE',
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: '25.2048',
              longitude: '55.2708',
            },
            priceRange: '$$',
            image: 'https://mztechnicals.com/logo.png',
            sameAs: ['https://www.instagram.com/mztechnicalsofficals/'],
            openingHoursSpecification: {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
              opens: '08:00',
              closes: '20:00',
            },
          })}
        </script>
      </Helmet>

      <Header />
      <main>
        <Hero />
        <Services />
        <Showcase3D />
        <Testimonials />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
