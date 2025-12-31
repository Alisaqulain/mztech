import Services from '@/sections/Services'
import CTA from '@/sections/CTA'

export const metadata = {
  title: 'Services',
  description: 'Comprehensive handyman and technical services including electrical, plumbing, painting, AC servicing, tiling, and more.',
}

export default function ServicesPage() {
  return (
    <>
      <div className="pt-32">
        <Services />
      </div>
      <CTA />
    </>
  )
}

