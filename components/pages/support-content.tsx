'use client'

import { Search, Book, MessageCircle, Mail, Phone, FileText, ArrowRight, HelpCircle } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const popularArticles = [
    {
        title: 'Getting Started with TwineCapital',
        category: 'Basics',
        readTime: '5 min read',
        link: '#'
    },
    {
        title: 'How to Connect Your Bank Account',
        category: 'Integrations',
        readTime: '3 min read',
        link: '#'
    },
    {
        title: 'Understanding VAT Reports',
        category: 'Compliance',
        readTime: '8 min read',
        link: '#'
    },
    {
        title: 'Inviting Team Members',
        category: 'Account',
        readTime: '2 min read',
        link: '#'
    },
    {
        title: 'Setting Up Recurring Invoices',
        category: 'Invoicing',
        readTime: '4 min read',
        link: '#'
    },
    {
        title: 'Exporting Data for Your Accountant',
        category: 'Reporting',
        readTime: '3 min read',
        link: '#'
    }
]

const categories = [
    { icon: Book, name: 'Getting Started', count: 12 },
    { icon: FileText, name: 'Invoicing & Payments', count: 24 },
    { icon: HelpCircle, name: 'Troubleshooting', count: 8 },
    { icon: MessageCircle, name: 'Account Management', count: 15 }
]

export default function SupportContent() {
    const [searchQuery, setSearchQuery] = useState('')

    return (
        <div className="flex-1">
            {/* Hero Section */}
            <section className="py-20 lg:py-32 bg-brand-900 text-white text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-brand-800 via-brand-900 to-neutral-900" />
                <div className="container-custom relative z-10">
                    <h1 className="text-4xl sm:text-5xl font-bold font-heading mb-6">
                        How can we help you?
                    </h1>
                    <p className="text-xl text-brand-100 max-w-2xl mx-auto mb-12">
                        Search our knowledge base or get in touch with our support team.
                    </p>

                    {/* Search Bar */}
                    <div className="max-w-2xl mx-auto relative">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-neutral-400" />
                        <input
                            type="text"
                            placeholder="Search for articles, guides, and tutorials..."
                            className="w-full pl-16 pr-6 py-5 rounded-2xl bg-white text-neutral-900 placeholder-neutral-500 shadow-xl focus:ring-4 focus:ring-brand-500/30 outline-none transition-all text-lg"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="py-12 bg-white border-b border-neutral-100">
                <div className="container-custom">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {categories.map((cat, index) => (
                            <div key={index} className="p-6 rounded-xl bg-neutral-50 border border-neutral-100 hover:border-brand-200 hover:shadow-md transition-all cursor-pointer group text-center">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-brand-600 group-hover:scale-110 transition-transform">
                                    <cat.icon className="h-6 w-6" />
                                </div>
                                <h3 className="font-bold text-neutral-900 mb-1">{cat.name}</h3>
                                <p className="text-sm text-neutral-500">{cat.count} articles</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Popular Articles */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <h2 className="text-2xl font-bold font-heading text-neutral-900 mb-8">Popular Articles</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {popularArticles.map((article, index) => (
                            <Link key={index} href={article.link} className="group block p-6 rounded-xl border border-neutral-200 hover:border-brand-300 hover:shadow-md transition-all">
                                <div className="text-xs font-semibold text-brand-600 uppercase tracking-wider mb-2">
                                    {article.category}
                                </div>
                                <h3 className="text-lg font-bold text-neutral-900 mb-2 group-hover:text-brand-700 transition-colors">
                                    {article.title}
                                </h3>
                                <div className="flex items-center justify-between mt-4 text-sm text-neutral-500">
                                    <span>{article.readTime}</span>
                                    <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Options */}
            <section className="py-20 bg-neutral-50">
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">Still need help?</h2>
                        <p className="text-neutral-600">Our support team is available Mon-Fri, 8am - 5pm SAST.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-200 text-center">
                            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-6 text-blue-600">
                                <MessageCircle className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold text-neutral-900 mb-2">Live Chat</h3>
                            <p className="text-neutral-600 mb-6 text-sm">Chat with a support agent in real-time.</p>
                            <button className="btn-secondary w-full justify-center">Start Chat</button>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-200 text-center">
                            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mx-auto mb-6 text-green-600">
                                <Mail className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold text-neutral-900 mb-2">Email Support</h3>
                            <p className="text-neutral-600 mb-6 text-sm">Get a response within 24 hours.</p>
                            <Link href="mailto:support@twinecapital.com" className="btn-secondary w-full justify-center">Send Email</Link>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-200 text-center">
                            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mx-auto mb-6 text-purple-600">
                                <Phone className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold text-neutral-900 mb-2">Phone Support</h3>
                            <p className="text-neutral-600 mb-6 text-sm">Available for Enterprise plans.</p>
                            <Link href="tel:+27111234567" className="btn-secondary w-full justify-center">Call Us</Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
