'use client'

import { Search, ArrowRight, Building, CreditCard, ShoppingCart, Briefcase, Plus } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const categories = [
    { id: 'all', name: 'All Integrations' },
    { id: 'banking', name: 'Banking' },
    { id: 'payments', name: 'Payments' },
    { id: 'ecommerce', name: 'E-commerce' },
    { id: 'productivity', name: 'Productivity' }
]

const integrations = [
    {
        name: 'Standard Bank',
        category: 'banking',
        description: 'Direct bank feed integration for automatic transaction import.',
        logo: '🏦',
        popular: true
    },
    {
        name: 'FNB',
        category: 'banking',
        description: 'Securely sync your FNB business accounts in real-time.',
        logo: '🏦',
        popular: true
    },
    {
        name: 'ABSA',
        category: 'banking',
        description: 'Connect your ABSA accounts for seamless reconciliation.',
        logo: '🏦',
        popular: false
    },
    {
        name: 'Nedbank',
        category: 'banking',
        description: 'Automated transaction fetching from Nedbank accounts.',
        logo: '🏦',
        popular: false
    },
    {
        name: 'Capitec',
        category: 'banking',
        description: 'Sync your Capitec business profile effortlessly.',
        logo: '🏦',
        popular: true
    },
    {
        name: 'PayFast',
        category: 'payments',
        description: 'Accept payments on invoices via PayFast.',
        logo: '💳',
        popular: true
    },
    {
        name: 'Yoco',
        category: 'payments',
        description: 'Import Yoco sales data directly into your books.',
        logo: '💳',
        popular: true
    },
    {
        name: 'Stripe',
        category: 'payments',
        description: 'Global payment processing for international clients.',
        logo: '💳',
        popular: false
    },
    {
        name: 'PayPal',
        category: 'payments',
        description: 'Receive international payments and sync fees automatically.',
        logo: '💳',
        popular: false
    },
    {
        name: 'Shopify',
        category: 'ecommerce',
        description: 'Sync orders, refunds, and fees from your Shopify store.',
        logo: '🛍️',
        popular: true
    },
    {
        name: 'WooCommerce',
        category: 'ecommerce',
        description: 'Connect your WordPress store for automated sales tracking.',
        logo: '🛍️',
        popular: false
    },
    {
        name: 'Slack',
        category: 'productivity',
        description: 'Get notifications for paid invoices and new expenses.',
        logo: '💬',
        popular: false
    },
    {
        name: 'Google Drive',
        category: 'productivity',
        description: 'Automatically backup your invoices and receipts.',
        logo: '📁',
        popular: false
    }
]

export default function IntegrationsContent() {
    const [activeCategory, setActiveCategory] = useState('all')
    const [searchQuery, setSearchQuery] = useState('')

    const filteredIntegrations = integrations.filter(item => {
        const matchesCategory = activeCategory === 'all' || item.category === activeCategory
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(searchQuery.toLowerCase())
        return matchesCategory && matchesSearch
    })

    return (
        <div className="flex-1">
            {/* Hero Section */}
            <section className="py-20 lg:py-32 bg-neutral-900 text-white">
                <div className="container-custom">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading mb-6">
                            Connect with your
                            <span className="text-brand-500"> favorite tools</span>
                        </h1>
                        <p className="text-xl text-neutral-400 leading-relaxed mb-12">
                            TwineCapital integrates seamlessly with the banks, payment gateways, and apps
                            you already use to run your business.
                        </p>

                        {/* Search Bar */}
                        <div className="max-w-xl mx-auto relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-500" />
                            <input
                                type="text"
                                placeholder="Search integrations..."
                                className="w-full pl-12 pr-4 py-4 rounded-xl bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-500 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Integrations Grid */}
            <section className="py-20 bg-white min-h-screen">
                <div className="container-custom">
                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Sidebar Navigation */}
                        <div className="lg:w-64 flex-shrink-0">
                            <div className="sticky top-24 space-y-2">
                                <h3 className="font-semibold text-neutral-900 mb-4 px-4">Categories</h3>
                                {categories.map((category) => (
                                    <button
                                        key={category.id}
                                        onClick={() => setActiveCategory(category.id)}
                                        className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${activeCategory === category.id
                                                ? 'bg-brand-50 text-brand-700 font-medium'
                                                : 'text-neutral-600 hover:bg-neutral-50'
                                            }`}
                                    >
                                        {category.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Grid */}
                        <div className="flex-1">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredIntegrations.map((item, index) => (
                                    <div key={index} className="group bg-white rounded-xl border border-neutral-200 p-6 hover:shadow-lg hover:border-brand-200 transition-all duration-300">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="w-12 h-12 bg-neutral-50 rounded-lg flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                                {item.logo}
                                            </div>
                                            {item.popular && (
                                                <span className="bg-brand-50 text-brand-700 text-xs font-medium px-2 py-1 rounded-full">
                                                    Popular
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="text-lg font-bold text-neutral-900 mb-2">{item.name}</h3>
                                        <p className="text-sm text-neutral-600 mb-4 line-clamp-2">
                                            {item.description}
                                        </p>
                                        <Link href="/contact" className="text-brand-600 font-medium text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                                            Connect <ArrowRight className="h-3 w-3" />
                                        </Link>
                                    </div>
                                ))}

                                {/* Request Integration Card */}
                                <div className="bg-neutral-50 rounded-xl border border-dashed border-neutral-300 p-6 flex flex-col items-center justify-center text-center hover:bg-neutral-100 transition-colors cursor-pointer group">
                                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                                        <Plus className="h-6 w-6 text-neutral-400" />
                                    </div>
                                    <h3 className="text-lg font-bold text-neutral-900 mb-2">Missing something?</h3>
                                    <p className="text-sm text-neutral-600 mb-4">
                                        Tell us what integration you need next.
                                    </p>
                                    <Link href="/contact" className="text-neutral-900 font-medium text-sm underline decoration-neutral-300 hover:decoration-neutral-900 transition-all">
                                        Request Integration
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* API CTA */}
            <section className="py-20 bg-neutral-50 border-t border-neutral-200">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-6">
                            Build your own integration
                        </h2>
                        <p className="text-lg text-neutral-600 mb-8">
                            Are you a developer? Use our robust API to build custom connections
                            and extend TwineCapital's functionality.
                        </p>
                        <div className="flex justify-center">
                            <Link href="/contact" className="btn-secondary">
                                View API Documentation
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
