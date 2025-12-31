import type { Metadata } from 'next'
import IntegrationsContent from '@/components/pages/integrations-content'

export const metadata: Metadata = {
    title: 'Integrations - Connect Your Favorite Tools | TwineCapital',
    description: 'Seamlessly connect TwineCapital with major South African banks, payment gateways, and business tools.',
    keywords: 'integrations, bank feed, payment gateway, Xero, QuickBooks, SARS eFiling, South Africa',
}

export default function IntegrationsPage() {
    return (
        <>
            <IntegrationsContent />
        </>
    )
}
