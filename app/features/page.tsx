import type { Metadata } from 'next'
import FeaturesContent from '@/components/pages/features-content'

export const metadata: Metadata = {
  title: 'Features - Complete Accounting Solution | TwineCapital',
  description: 'Discover all the powerful features TwineCapital offers for South African businesses: smart invoicing, expense tracking, bank integration, financial reporting, and more.',
  keywords: 'accounting features, invoicing software, expense tracking, financial reporting, South Africa tax compliance, bank integration, AI-powered accounting',
}

export default function FeaturesPage() {
  return (
    <>
      <FeaturesContent />
    </>
  )
}
