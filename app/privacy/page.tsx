import type { Metadata } from 'next'
import PrivacyContent from '@/components/pages/privacy-content'

export const metadata: Metadata = {
    title: 'Privacy Policy | TwineCapital',
    description: 'TwineCapital Privacy Policy - How we collect, use, and protect your personal data in compliance with GDPR and POPIA.',
}

export default function PrivacyPage() {
    return (
        <>
            <PrivacyContent />
        </>
    )
}
