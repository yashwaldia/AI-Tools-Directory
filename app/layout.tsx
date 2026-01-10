// app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

// ============================================================================
// PRODUCTION SEO METADATA
// ============================================================================
export const metadata: Metadata = {
  // Basic
  title: {
    default: 'AI Tools Directory - Discover 5,000+ AI Tools',
    template: '%s | AI Tools Directory',
  },
  
  description: 'Discover and compare 5,000+ AI tools across 50+ categories. Updated daily with the latest AI innovations for chat, writing, image generation, code, video, and more.',
  
  keywords: ['AI tools', 'artificial intelligence', 'ChatGPT', 'Midjourney', 'AI comparison', 'AI reviews', 'best AI tools', 'AI directory'],
  
  // Open Graph
  openGraph: {
    title: 'AI Tools Directory - 5,000+ AI Tools',
    description: 'Discover and compare the best AI tools. Updated daily.',
    url: process.env.NEXT_PUBLIC_APP_URL || 'https://aitoolsdirectory.com',
    siteName: 'AI Tools Directory',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'AI Tools Directory',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  
  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'AI Tools Directory - 5,000+ AI Tools',
    description: 'Discover and compare the best AI tools. Updated daily.',
    images: ['/og-image.jpg'],
    creator: '@aitoolsdirectory',
  },
  
  // Favicons
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  
  // Robots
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
  
  // Verification tags for SEO
  verification: {
    google: 'your-google-verification-code', // Add your Google Search Console code
    // yandex: 'your-yandex-verification',
    // bing: 'your-bing-verification',
  },
  
  alternates: {
    canonical: '/',
  },
}

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased bg-background text-foreground">
        <div className="flex min-h-screen flex-col">
          {/* ✅ Header appears ONCE globally */}
          <Header />
          
          {/* ✅ Main content area */}
          <main className="flex-1">
            {children}
          </main>
          
          {/* ✅ Footer appears ONCE globally */}
          <Footer />
        </div>
      </body>
    </html>
  )
}
