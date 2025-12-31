'use client'

import Link from 'next/link'
import { TrendingUp, Globe, Target, ArrowRight, BarChart, ShieldCheck } from 'lucide-react'

const marketStats = [
    {
        value: '$3B+',
        label: 'African Fintech Market',
        description: 'Projected growth by 2025'
    },
    {
        value: '60%',
        label: 'SME Digital Adoption',
        description: 'Increasing year-over-year'
    },
    {
        value: '50M+',
        label: 'Target SMEs',
        description: 'Across key African markets'
    }
]

const roadmap = [
    {
        phase: 'Phase 1 (Completed)',
        title: 'Foundation',
        items: ['Core Invoicing', 'Expense Tracking', 'Basic Reporting', 'SA Bank Integration']
    },
    {
        phase: 'Phase 2 (Current)',
        title: 'Intelligence',
        items: ['AI Expense Categorization', 'Cash Flow Prediction', 'Mobile App Beta', 'Payroll Integration']
    },
    {
        phase: 'Phase 3 (Next)',
        title: 'Expansion',
        items: ['Multi-country Support', 'API Marketplace', 'Lending Products', 'Enterprise Tier']
    }
]

export default function InvestorsContent() {
    return (
        <div className="flex-1">
            {/* Hero Section */}
            <section className="py-20 lg:py-32 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 rounded-full bg-brand-900/50 px-4 py-2 text-sm font-medium text-brand-300 border border-brand-700 mb-8">
                            <TrendingUp className="h-4 w-4" />
                            <span>Investment Opportunity</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading mb-6">
                            Capturing the African <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-secondary-400">Fintech Revolution</span>
                        </h1>
                        <p className="text-xl text-neutral-300 leading-relaxed mb-8 max-w-2xl mx-auto">
                            TwineCapital is positioned to become the operating system for African SMEs,
                            solving critical financial challenges with AI-driven technology.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/contact"
                                className="btn-primary bg-brand-600 hover:bg-brand-500 text-white border-none"
                            >
                                Request Pitch Deck
                                <ArrowRight className="h-4 w-4 ml-2" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Market Opportunity */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
                        <div>
                            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-900 mb-6">
                                The Market Opportunity
                            </h2>
                            <div className="space-y-6 text-lg text-neutral-600 leading-relaxed">
                                <p>
                                    Africa's digital economy is booming, yet millions of SMEs still rely on
                                    spreadsheets and paper-based accounting. The gap between traditional
                                    banking and business needs is widening.
                                </p>
                                <p>
                                    TwineCapital bridges this gap by providing an accessible, intelligent,
                                    and locally-compliant financial platform. We're not just building software;
                                    we're building the financial infrastructure for the next generation of
                                    African businesses.
                                </p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {marketStats.map((stat, index) => (
                                <div key={index} className="bg-neutral-50 p-6 rounded-2xl border border-neutral-100">
                                    <div className="text-4xl font-bold text-brand-600 mb-2">{stat.value}</div>
                                    <div className="font-semibold text-neutral-900 mb-1">{stat.label}</div>
                                    <div className="text-sm text-neutral-500">{stat.description}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Why TwineCapital */}
            <section className="py-20 bg-neutral-50">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-900 mb-6">
                            Why TwineCapital Wins
                        </h2>
                        <p className="text-lg text-neutral-600">
                            Our competitive advantage in a crowded market
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100">
                            <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center mb-6">
                                <Globe className="h-6 w-6 text-brand-600" />
                            </div>
                            <h3 className="text-xl font-bold text-neutral-900 mb-3">Hyper-Local Focus</h3>
                            <p className="text-neutral-600">
                                Built specifically for SA tax laws, banking standards, and business practices.
                                We solve problems global competitors ignore.
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100">
                            <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center mb-6">
                                <Target className="h-6 w-6 text-secondary-600" />
                            </div>
                            <h3 className="text-xl font-bold text-neutral-900 mb-3">AI-First Approach</h3>
                            <p className="text-neutral-600">
                                Our proprietary AI models automate 90% of manual data entry, giving us
                                a significant product advantage in efficiency.
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100">
                            <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center mb-6">
                                <ShieldCheck className="h-6 w-6 text-accent-600" />
                            </div>
                            <h3 className="text-xl font-bold text-neutral-900 mb-3">Trust & Compliance</h3>
                            <p className="text-neutral-600">
                                Bank-grade security and automated compliance checks build trust with
                                conservative business owners.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Roadmap */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-900 mb-6">
                            Product Roadmap
                        </h2>
                        <p className="text-lg text-neutral-600">
                            Our strategic path to market dominance
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {roadmap.map((phase, index) => (
                            <div key={index} className="relative">
                                <div className="bg-white p-8 rounded-2xl border border-neutral-200 h-full hover:border-brand-300 transition-colors">
                                    <div className="text-sm font-semibold text-brand-600 mb-2">{phase.phase}</div>
                                    <h3 className="text-xl font-bold text-neutral-900 mb-6">{phase.title}</h3>
                                    <ul className="space-y-3">
                                        {phase.items.map((item, i) => (
                                            <li key={i} className="flex items-center gap-2 text-neutral-600">
                                                <div className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-neutral-900 text-white">
                <div className="container-custom text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-6">
                        Ready to shape the future of finance?
                    </h2>
                    <p className="text-xl text-neutral-300 mb-8 max-w-2xl mx-auto">
                        Join us in building the most trusted financial platform for African businesses.
                    </p>
                    <Link
                        href="/contact"
                        className="btn-primary bg-brand-600 hover:bg-brand-500 text-white border-none text-lg px-8 py-4"
                    >
                        Contact Investor Relations
                    </Link>
                </div>
            </section>
        </div>
    )
}
