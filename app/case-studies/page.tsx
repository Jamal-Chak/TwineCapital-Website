import type { Metadata } from 'next'
import CaseStudiesContent from '@/components/pages/case-studies-content'

export const metadata: Metadata = {
    title: 'Case Studies - Customer Success Stories | TwineCapital',
    description: 'Discover how South African businesses are saving time and money with TwineCapital.',
}

export default function CaseStudiesPage() {
    return (
        <>
            <CaseStudiesContent />
        </>
    )
}
