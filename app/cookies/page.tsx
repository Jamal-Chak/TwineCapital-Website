import type { Metadata } from 'next'
import CookiesContent from '@/components/pages/cookies-content'

export const metadata: Metadata = {
    title: 'Cookie Policy | TwineCapital',
    description: 'Learn how TwineCapital uses cookies and similar tracking technologies on our platform.',
}

export default function CookiesPage() {
    return (
        <>
            <CookiesContent />
        </>
    )
}
