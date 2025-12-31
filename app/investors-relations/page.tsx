import type { Metadata } from 'next'
import InvestorsRelationsContent from '@/components/pages/investors-relations-content'

export const metadata: Metadata = {
    title: 'Investor Relations - Invest in African Fintech | TwineCapital',
    description: 'Join TwineCapital in revolutionizing financial management for African businesses. View our roadmap, financials, and investment opportunities.',
    keywords: 'investor relations, fintech investment, african startups, TwineCapital stock, financial roadmap',
}

export default function InvestorsRelationsPage() {
    return (
        <>
            <InvestorsRelationsContent />
        </>
    )
}
