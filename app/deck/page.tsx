import type { Metadata } from 'next'
import DeckContent from '@/components/pages/deck-content'

export const metadata: Metadata = {
    title: 'Investor Deck - TwineCapital',
    description: 'Investment opportunity overview for TwineCapital - AI-Powered Accounting for Africa.',
    robots: {
        index: false, // Keep it hidden from search engines
        follow: false,
    },
}

export default function DeckPage() {
    return (
        <>
            <DeckContent />
        </>
    )
}
