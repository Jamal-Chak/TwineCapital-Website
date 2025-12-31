import type { Metadata } from 'next'
import PressContent from '@/components/pages/press-content'

export const metadata: Metadata = {
    title: 'Press & Media - News and Assets | TwineCapital',
    description: 'Latest news, press releases, and brand assets for TwineCapital. Contact our media team for inquiries.',
    keywords: 'press, media kit, brand assets, news, press releases, TwineCapital news',
}

export default function PressPage() {
    return (
        <>
            <PressContent />
        </>
    )
}
