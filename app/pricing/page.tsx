import type { Metadata } from 'next'
import PricingContent from '@/components/pages/pricing-content'

export const metadata: Metadata = {
  title: 'Pricing - Transparent Plans for Every Business | TwineCapital',
  description: 'Choose the perfect plan for your South African business. From starter to enterprise, find the right pricing tier for your accounting needs.',
  keywords: 'pricing, accounting software pricing, SA business plans, invoicing software costs, subscription plans',
}

export default function PricingPage() {
  return (
    <>
      <PricingContent />
    </>
  )
}
