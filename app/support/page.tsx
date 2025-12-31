import type { Metadata } from 'next'
import SupportContent from '@/components/pages/support-content'

export const metadata: Metadata = {
    title: 'Support Center - Help & Documentation | TwineCapital',
    description: 'Get help with TwineCapital. Browse our knowledge base, view tutorials, or contact our support team.',
    keywords: 'support, help center, documentation, tutorials, contact support, TwineCapital help',
}

export default function SupportPage() {
    return (
        <>
            <SupportContent />
        </>
    )
}
