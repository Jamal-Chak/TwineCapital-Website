import type { Metadata } from 'next'
import AboutContent from '@/components/pages/about-content'

export const metadata: Metadata = {
  title: 'About Us - TwineCapital Team & Company History',
  description: 'Learn about TwineCapital\'s mission to simplify accounting for South African businesses. Meet our team and discover our journey to revolutionize financial management.',
  keywords: 'about TwineCapital, company history, accounting software team, South Africa fintech, founders story',
}

export default function AboutPage() {
  return (
    <>
      <AboutContent />
    </>
  )
}
