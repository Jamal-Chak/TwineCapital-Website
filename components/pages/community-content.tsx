'use client'

import { MessageSquare, Users, Calendar, ArrowRight, Slack, Twitter, Linkedin } from 'lucide-react'
import Link from 'next/link'

const events = [
    {
        title: 'Tax Season Prep Workshop',
        date: 'Nov 28, 2025',
        time: '10:00 AM SAST',
        type: 'Webinar',
        image: '📅'
    },
    {
        title: 'Founder Meetup: Cape Town',
        date: 'Dec 05, 2025',
        time: '6:00 PM SAST',
        type: 'In-Person',
        image: '🏙️'
    },
    {
        title: 'Scaling Your SME with AI',
        date: 'Dec 12, 2025',
        time: '2:00 PM SAST',
        type: 'Webinar',
        image: '🤖'
    }
]

const discussions = [
    {
        title: 'Best practices for managing remote teams?',
        author: 'Sarah K.',
        replies: 24,
        category: 'Management'
    },
    {
        title: 'How to handle late payments from big clients',
        author: 'David M.',
        replies: 18,
        category: 'Finance'
    },
    {
        title: 'Recommendations for payment gateways in Kenya',
        author: 'John O.',
        replies: 32,
        category: 'Expansion'
    }
]

export default function CommunityContent() {
    return (
        <div className="flex-1">
            {/* Hero Section */}
            <section className="py-20 lg:py-32 bg-white text-center">
                <div className="container-custom">
                    <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-600 border border-brand-100 mb-8">
                        <Users className="h-4 w-4" />
                        <span>5,000+ Members Strong</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-neutral-900 mb-6">
                        Join the
                        <span className="text-gradient-primary"> Conversation</span>
                    </h1>
                    <p className="text-xl text-neutral-600 leading-relaxed max-w-2xl mx-auto mb-12">
                        Connect with thousands of African entrepreneurs, share insights, and grow your business together.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="#" className="btn-primary px-8 py-4 text-lg inline-flex items-center gap-2">
                            <Slack className="h-5 w-5" />
                            Join Slack Community
                        </Link>
                        <Link href="#" className="px-8 py-4 text-lg font-semibold text-neutral-700 border border-neutral-300 rounded-lg hover:bg-neutral-50 transition-colors inline-flex items-center gap-2">
                            <MessageSquare className="h-5 w-5" />
                            Visit Forum
                        </Link>
                    </div>
                </div>
            </section>

            {/* Upcoming Events */}
            <section className="py-20 bg-neutral-50">
                <div className="container-custom">
                    <div className="flex items-center justify-between mb-12">
                        <h2 className="text-3xl font-bold font-heading text-neutral-900">Upcoming Events</h2>
                        <Link href="#" className="text-brand-600 font-medium hover:underline inline-flex items-center gap-1">
                            View All <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {events.map((event, index) => (
                            <div key={index} className="bg-white rounded-2xl overflow-hidden border border-neutral-200 hover:shadow-lg transition-shadow group">
                                <div className="h-48 bg-neutral-100 flex items-center justify-center text-6xl">
                                    {event.image}
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-2 text-sm text-brand-600 font-medium mb-2">
                                        <Calendar className="h-4 w-4" />
                                        {event.date} • {event.time}
                                    </div>
                                    <h3 className="text-xl font-bold text-neutral-900 mb-2 group-hover:text-brand-700 transition-colors">
                                        {event.title}
                                    </h3>
                                    <div className="inline-block px-3 py-1 rounded-full bg-neutral-100 text-neutral-600 text-xs font-medium">
                                        {event.type}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Forum Highlights */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-8 text-center">Trending Discussions</h2>
                        <div className="space-y-4">
                            {discussions.map((discussion, index) => (
                                <div key={index} className="flex items-center justify-between p-6 bg-white border border-neutral-200 rounded-xl hover:border-brand-300 transition-colors cursor-pointer">
                                    <div>
                                        <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
                                            {discussion.category}
                                        </div>
                                        <h3 className="text-lg font-bold text-neutral-900 mb-1">
                                            {discussion.title}
                                        </h3>
                                        <div className="text-sm text-neutral-500">
                                            Posted by <span className="text-neutral-900 font-medium">{discussion.author}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-neutral-400">
                                        <MessageSquare className="h-4 w-4" />
                                        <span className="font-medium">{discussion.replies}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 text-center">
                            <Link href="#" className="btn-secondary">
                                View All Discussions
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Social Channels */}
            <section className="py-20 bg-neutral-900 text-white">
                <div className="container-custom text-center">
                    <h2 className="text-3xl font-bold font-heading mb-12">Follow us on social</h2>
                    <div className="flex justify-center gap-8">
                        <Link href="#" className="group flex flex-col items-center gap-4">
                            <div className="w-16 h-16 bg-neutral-800 rounded-2xl flex items-center justify-center group-hover:bg-[#1DA1F2] transition-colors duration-300">
                                <Twitter className="h-8 w-8 text-white" />
                            </div>
                            <span className="font-medium text-neutral-400 group-hover:text-white">Twitter</span>
                        </Link>
                        <Link href="#" className="group flex flex-col items-center gap-4">
                            <div className="w-16 h-16 bg-neutral-800 rounded-2xl flex items-center justify-center group-hover:bg-[#0A66C2] transition-colors duration-300">
                                <Linkedin className="h-8 w-8 text-white" />
                            </div>
                            <span className="font-medium text-neutral-400 group-hover:text-white">LinkedIn</span>
                        </Link>
                        <Link href="#" className="group flex flex-col items-center gap-4">
                            <div className="w-16 h-16 bg-neutral-800 rounded-2xl flex items-center justify-center group-hover:bg-[#E1306C] transition-colors duration-300">
                                <Users className="h-8 w-8 text-white" />
                            </div>
                            <span className="font-medium text-neutral-400 group-hover:text-white">Instagram</span>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
