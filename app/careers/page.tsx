import type { Metadata } from 'next'
import CareersContent from '@/components/pages/careers-content'

export const metadata: Metadata = {
    title: 'Careers - Join the Team | TwineCapital',
    description: 'Help us build the future of African finance. View open positions in Engineering, Sales, and Marketing.',
    keywords: 'careers, jobs, fintech jobs, software engineering, sales, marketing, South Africa, remote work',
}

export default function CareersPage() {
    return (
        <>
            <CareersContent />
        </>
    )
}
