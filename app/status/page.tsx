import type { Metadata } from 'next'
import StatusContent from '@/components/pages/status-content'

export const metadata: Metadata = {
    title: 'System Status | TwineCapital',
    description: 'Real-time status information for TwineCapital services and APIs.',
}

export default function StatusPage() {
    return (
        <>
            <StatusContent />
        </>
    )
}
