import type { Metadata } from 'next'
import TermsContent from '@/components/pages/terms-content'

export const metadata: Metadata = {
    title: 'Terms of Service | TwineCapital',
    description: 'TwineCapital Terms of Service - The legal terms and conditions governing your use of our accounting platform.',
}

export default function TermsPage() {
    return (
        <>
            <TermsContent />
        </>
    )
}
