import type { Metadata } from 'next'
import ContactContent from '@/components/pages/contact-content'

export const metadata: Metadata = {
  title: 'Contact Us - Get Started with TwineCapital Today',
  description: 'Ready to transform your accounting? Contact TwineCapital for a demo, free trial, or support. Our team is here to help your South African business succeed.',
  keywords: 'contact TwineCapital, demo request, free trial, accounting software support, South Africa, business accounting',
}

export default function ContactPage() {
  return (
    <>
      <ContactContent />
    </>
  )
}
