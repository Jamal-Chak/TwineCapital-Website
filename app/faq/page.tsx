import type { Metadata } from 'next'
import FAQContent from '@/components/pages/faq-content'

export const metadata: Metadata = {
    title: 'FAQ - Frequently Asked Questions | TwineCapital',
    description: 'Find answers to common questions about TwineCapital pricing, features, security, and support.',
    keywords: 'faq, help, support, pricing questions, security questions, TwineCapital help',
}

export default function FAQPage() {
    return (
        <>
            <FAQContent />
        </>
    )
}
