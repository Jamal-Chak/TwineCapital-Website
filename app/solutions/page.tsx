import type { Metadata } from 'next'
import SolutionsContent from '@/components/pages/solutions-content'

export const metadata: Metadata = {
    title: 'Solutions - Tailored Accounting for Every Business | TwineCapital',
    description: 'Whether you are a startup, small business, or freelancer, TwineCapital adapts to your needs with AI-powered accounting tools.',
    keywords: 'accounting solutions, startup accounting, small business finance, freelancer invoicing, South Africa',
}

export default function SolutionsPage() {
    return (
        <>
            <SolutionsContent />
        </>
    )
}
