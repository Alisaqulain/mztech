import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import LayoutWrapper from '@/components/LayoutWrapper'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: {
    default: 'MZ Technicals - Professional Handyman & Technical Services',
    template: '%s | MZ Technicals',
  },
  description: 'Premium handyman and technical services. Expert electrical, plumbing, painting, AC servicing, tiling, and more. Trust, strength, technology, precision.',
  keywords: ['handyman', 'electrical services', 'plumbing', 'painting', 'AC servicing', 'tiling', 'technical services'],
  authors: [{ name: 'MZ Technicals' }],
  creator: 'MZ Technicals',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mztechnicals.com',
    siteName: 'MZ Technicals',
    title: 'MZ Technicals - Professional Handyman & Technical Services',
    description: 'Premium handyman and technical services. Expert electrical, plumbing, painting, AC servicing, tiling, and more.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'MZ Technicals',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MZ Technicals - Professional Handyman & Technical Services',
    description: 'Premium handyman and technical services. Expert electrical, plumbing, painting, AC servicing, tiling, and more.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  )
}

