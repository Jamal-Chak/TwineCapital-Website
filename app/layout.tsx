import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://twinecapital.com'),
  title: {
    default: 'TwineCapital - Accounting, Intelligently Engineered',
    template: '%s | TwineCapital',
  },
  description: 'Streamline invoicing, expenses, and financial reporting with TwineCapital\'s intelligent accounting software. Built for South African businesses.',
  keywords: [
    'accounting software',
    'South Africa',
    'invoicing',
    'expense tracking',
    'financial reporting',
    'business accounting',
    'Tax compliance',
    'Small business'
  ],
  authors: [{ name: 'TwineCapital Team' }],
  creator: 'TwineCapital',
  openGraph: {
    type: 'website',
    locale: 'en_ZA',
    url: 'https://twinecapital.com',
    title: 'TwineCapital - Accounting, Intelligently Engineered',
    description: 'Streamline invoicing, expenses, and financial reporting with TwineCapital\'s intelligent accounting software. Built for South African businesses.',
    siteName: 'TwineCapital',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'TwineCapital - Intelligent Accounting Software',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TwineCapital - Accounting, Intelligently Engineered',
    description: 'Streamline invoicing, expenses, and financial reporting with TwineCapital\'s intelligent accounting software. Built for South African businesses.',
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

}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-white font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'TwineCapital',
              url: 'https://twinecapital.com',
              logo: 'https://twinecapital.com/logo.png',
              sameAs: [
                'https://twitter.com/twinecapital',
                'https://linkedin.com/company/twinecapital',
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+27-11-123-4567',
                contactType: 'customer service',
                areaServed: 'ZA',
                availableLanguage: 'en',
              },
            }),
          }}
        />
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-white focus:text-black">
          Skip to content
        </a>
        <div className="relative flex min-h-screen flex-col">
          <Header />
          <div className="flex-1" id="main-content">
            {children}
          </div>
          <Footer />
        </div>
      </body>
    </html>
  )
}
