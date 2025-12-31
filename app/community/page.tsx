import type { Metadata } from 'next'
import CommunityContent from '@/components/pages/community-content'

export const metadata: Metadata = {
    title: 'Community - Join the Conversation | TwineCapital',
    description: 'Connect with other African business owners, share tips, and grow together in the TwineCapital community.',
    keywords: 'community, forum, slack group, business networking, african entrepreneurs, TwineCapital events',
}

export default function CommunityPage() {
    return (
        <>
            <CommunityContent />
        </>
    )
}
