import type { Metadata } from 'next'
import HeroSection from '@/components/sections/hero-section'
import FeaturesSection from '@/components/sections/features-section'
import TestimonialsSection from '@/components/sections/testimonials-section'
import CTASection from '@/components/sections/cta-section'

export const metadata: Metadata = {
  title: 'TwineCapital - Accounting, Intelligently Engineered',
  description: 'Streamline invoicing, expenses, and financial reporting with TwineCapital\'s intelligent accounting software. Built for South African businesses.',
}

export default function Home() {
  return (
    <>
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <TestimonialsSection />
        <CTASection />
      </main>
    </>
  )
}
