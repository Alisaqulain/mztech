'use client'

import { useState, useEffect } from 'react'
import Loader from './Loader'
import Navigation from './Navigation'
import Footer from './Footer'
import SmoothScroll from './SmoothScroll'
import { AlertProvider } from './ui/AlertProvider'

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <Loader onComplete={() => setIsLoading(false)} />
  }

  return (
    <AlertProvider>
      <SmoothScroll>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </SmoothScroll>
    </AlertProvider>
  )
}

