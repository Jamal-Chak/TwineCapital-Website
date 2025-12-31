'use client'

import { TrendingUp, Users, Target, Calendar, Download, ArrowRight, PieChart, Globe } from 'lucide-react'
import Link from 'next/link'

const metrics = [
    { label: 'Active Users', value: '500+', growth: '+15% MoM' },
    { label: 'Invoices Processed', value: 'R 2.5M+', growth: '+22% MoM' },
    { label: 'Retention Rate', value: '94%', growth: 'Top Tier' },
    { label: 'CAC Payback', value: '4 Months', growth: 'Efficient' }
]

const roadmap = [
    {
        quarter: 'Q3 2025',
        title: 'Mobile App Launch',
        description: 'Native iOS and Android apps for on-the-go financial management.',
        status: 'In Progress'
    },
    {
        quarter: 'Q4 2025',
        title: 'Payroll Integration',
        description: 'Automated payroll processing compliant with SARS requirements.',
        status: 'Planned'
    },
    {
        quarter: 'Q1 2026',
        title: 'AI Financial Advisor',
        description: 'Advanced predictive analytics and personalized financial advice.',
        status: 'Planned'
    },
    {
        quarter: 'Q2 2026',
        title: 'Pan-African Expansion',
        description: 'Launch in Kenya and Nigeria with local currency support.',
        status: 'Planned'
    }
]

export default function InvestorsRelationsContent() {
    return (
        <div className="flex-1">
            {/* Hero Section */}
            <section className="py-20 lg:py-32 bg-neutral-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-900/30 via-neutral-900 to-neutral-900" />
                <div className="container-custom relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-4 py-2 text-sm font-medium text-brand-400 border border-brand-500/20 mb-8">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
                        </span>
                        Seed Round Open
                    </div>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading mb-6">
                        Invest in the Future of
                        <span className="text-brand-500"> African Fintech</span>
                    </h1>
                    <p className="text-xl text-neutral-400 leading-relaxed max-w-2xl mx-auto mb-12">
                        TwineCapital is building the financial operating system for the next generation of
                        African businesses. Join us on our journey to empower the continent's economy.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/deck" className="btn-primary px-8 py-4 text-lg inline-flex items-center gap-2">
                            View Pitch Deck
                            <ArrowRight className="h-5 w-5" />
                        </Link>
                        <Link href="/contact" className="px-8 py-4 text-lg font-semibold text-white border border-white/20 rounded-lg hover:bg-white/10 transition-colors">
                            Contact Founder
                        </Link>
                    </div>
                </div>
            </section>

            {/* Metrics Dashboard */}
            <section className="py-20 bg-white border-b border-neutral-100">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">Key Performance Metrics</h2>
                        <p className="text-neutral-600">Early indicators of strong product-market fit and operational efficiency.</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {metrics.map((metric, index) => (
                            <div key={index} className="p-6 bg-neutral-50 rounded-2xl border border-neutral-100 text-center">
                                <div className="text-3xl sm:text-4xl font-bold text-brand-600 mb-2">{metric.value}</div>
                                <div className="text-sm font-medium text-neutral-900 mb-1">{metric.label}</div>
                                <div className="text-xs text-green-600 font-medium bg-green-100 inline-block px-2 py-1 rounded-full">
                                    {metric.growth}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Vision & Strategy */}
            <section className="py-20 bg-neutral-50">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-900 mb-6">
                                Our Strategic Vision
                            </h2>
                            <div className="space-y-8">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-600 flex-shrink-0">
                                        <Target className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-neutral-900 mb-2">Solve the "Missing Middle"</h3>
                                        <p className="text-neutral-600">
                                            Bridge the gap between simple spreadsheets and complex enterprise ERPs for African SMEs.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-secondary-600 flex-shrink-0">
                                        <Globe className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-neutral-900 mb-2">Hyper-Local First</h3>
                                        <p className="text-neutral-600">
                                            Win markets by deeply integrating with local banks, tax authorities, and payment rails.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-accent-600 flex-shrink-0">
                                        <PieChart className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-neutral-900 mb-2">Data-Driven Lending</h3>
                                        <p className="text-neutral-600">
                                            Leverage accounting data to offer embedded finance products (loans, insurance) in the future.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-[4/3] bg-neutral-900 rounded-2xl overflow-hidden relative shadow-2xl">
                                {/* Abstract visualization of African continent/network */}
                                <div className="absolute inset-0 bg-gradient-to-br from-brand-900 to-neutral-900 opacity-80"></div>
                                <div className="absolute inset-0 flex items-center justify-center text-white/10">
                                    <Globe className="w-64 h-64" />
                                </div>
                                <div className="absolute bottom-8 left-8 right-8">
                                    <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
                                        <div className="text-white font-bold text-lg mb-2">Market Opportunity</div>
                                        <div className="text-neutral-300 text-sm">
                                            The African digital economy is projected to reach $712 Billion by 2050.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Roadmap */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">Product Roadmap</h2>
                        <p className="text-neutral-600">Our plan to capture the market and deliver value.</p>
                    </div>

                    <div className="relative max-w-4xl mx-auto">
                        {/* Vertical Line */}
                        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-neutral-200 hidden md:block"></div>

                        <div className="space-y-12">
                            {roadmap.map((item, index) => (
                                <div key={index} className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                    }`}>
                                    <div className="flex-1 w-full md:w-auto">
                                        <div className={`bg-white p-6 rounded-xl border border-neutral-200 shadow-sm hover:shadow-md transition-shadow ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'
                                            }`}>
                                            <div className="text-brand-600 font-bold text-sm mb-2">{item.quarter}</div>
                                            <h3 className="text-xl font-bold text-neutral-900 mb-2">{item.title}</h3>
                                            <p className="text-neutral-600 text-sm">{item.description}</p>
                                        </div>
                                    </div>

                                    <div className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full bg-brand-500 border-4 border-white shadow-sm flex-shrink-0">
                                        <div className="w-2 h-2 bg-white rounded-full"></div>
                                    </div>

                                    <div className="flex-1 w-full md:w-auto hidden md:block"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Download Center */}
            <section className="py-20 bg-neutral-900 text-white">
                <div className="container-custom">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-neutral-800 p-12 rounded-3xl border border-neutral-700">
                        <div>
                            <h2 className="text-3xl font-bold font-heading mb-4">Investor Resources</h2>
                            <p className="text-neutral-400 max-w-xl">
                                Download our latest materials to get a deeper understanding of our business model,
                                financials, and growth strategy.
                            </p>
                        </div>
                        <div className="flex flex-col gap-4 w-full md:w-auto">
                            <button className="btn-secondary w-full justify-between group">
                                <span>Pitch Deck (PDF)</span>
                                <Download className="h-5 w-5 text-neutral-400 group-hover:text-neutral-900" />
                            </button>
                            <button className="btn-secondary w-full justify-between group">
                                <span>One Pager</span>
                                <Download className="h-5 w-5 text-neutral-400 group-hover:text-neutral-900" />
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
