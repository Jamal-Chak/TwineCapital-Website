import type { Metadata } from 'next'
import GdprContent from '@/components/pages/gdpr-content'

export const metadata: Metadata = {
    title: 'GDPR Compliance | TwineCapital',
    description: 'TwineCapital GDPR compliance information and how we protect your data rights.',
}

export default function GdprPage() {
    return (
        <>
            <GdprContent />
        </>
    )
}
