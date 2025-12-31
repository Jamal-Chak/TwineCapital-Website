import type { Metadata } from 'next'
import RoadmapContent from '@/components/pages/roadmap-content'

export const metadata: Metadata = {
    title: 'Product Roadmap - The Future of TwineCapital',
    description: 'Explore our journey and see upcoming features for TwineCapital accounting software.',
}

export default function RoadmapPage() {
    return (
        <>
            <RoadmapContent />
        </>
    )
}
