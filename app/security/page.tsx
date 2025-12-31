import type { Metadata } from 'next'
import SecurityContent from '@/components/pages/security-content'

export const metadata: Metadata = {
    title: 'Security & Compliance - Your Data is Safe | TwineCapital',
    description: 'We use bank-grade encryption and strict compliance measures (POPIA) to keep your financial data secure.',
    keywords: 'security, data protection, POPIA compliance, encryption, bank-grade security, South Africa',
}

export default function SecurityPage() {
    return (
        <>
            <SecurityContent />
        </>
    )
}
