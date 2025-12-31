import type { Metadata } from 'next'
import InvestorsContent from '@/components/pages/investors-content'

export const metadata: Metadata = {
    title: 'Investors - TwineCapital Growth & Opportunity',
    description: 'Explore the investment opportunity with TwineCapital. Tapping into the booming African fintech market with AI-driven accounting solutions.',
    keywords: 'TwineCapital investors, fintech investment Africa, accounting software market, SaaS growth',
}

export default function InvestorsPage() {
    return (
        <>
            <InvestorsContent />
        </>
    )
}
