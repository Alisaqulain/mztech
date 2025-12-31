import AboutTimeline from '@/sections/AboutTimeline'
import Team from '@/sections/Team'

export const metadata = {
  title: 'About Us',
  description: 'Learn about MZ Technicals - our journey, mission, and commitment to providing premium handyman and technical services.',
}

export default function About() {
  return (
    <>
      <AboutTimeline />
      <Team />
    </>
  )
}


