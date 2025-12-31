import Hero3D from '@/sections/Hero3D'
import Services from '@/sections/Services'
import WhyChooseUs from '@/sections/WhyChooseUs'
import HowItWorks from '@/sections/HowItWorks'
import Testimonials from '@/sections/Testimonials'
import CTA from '@/sections/CTA'

export const metadata = {
  title: 'Home',
  description: 'MZ Technicals - Premium handyman and technical services. Expert electrical, plumbing, painting, AC servicing, tiling, and more.',
}

export default function Home() {
  return (
    <>
      <Hero3D />
      <Services />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <CTA />
    </>
  )
}


