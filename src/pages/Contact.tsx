import { Helmet } from 'react-helmet-async'
import Header from '../components/Header'
import Contact from '../sections/Contact'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'

export default function ContactPage() {
  return (
    <>
      <Helmet>
        <title>Contact Us | MZ Technicals - Get Free Quote Today</title>
        <meta
          name="description"
          content="Contact MZ Technicals in Dubai for professional handyman services. Call +971 58 822 6035, WhatsApp, or fill our contact form for a free quote."
        />
        <meta
          name="keywords"
          content="contact MZ Technicals, handyman Dubai contact, technical services Dubai phone, Dubai handyman quote"
        />
      </Helmet>

      <Header />
      <main className="pt-20">
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

