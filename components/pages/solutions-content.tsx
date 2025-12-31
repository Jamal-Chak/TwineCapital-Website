'use client'

import { Rocket, Briefcase, User, CheckCircle, ArrowRight, Zap, Shield, Smartphone } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const solutions = [
    {
        id: 'startups',
        icon: Rocket,
        title: 'For Startups',
        headline: 'Scale faster with automated finance',
        description: 'Focus on product and growth while TwineCapital handles your financial operations. Built for high-growth companies that need to move fast.',
        benefits: [
            'Automated burn rate tracking',
            'Investor-ready financial reports',
            'Multi-currency support for global expansion',
            'API access for custom integrations'
        ],
        color: 'brand'
    },
    {
        id: 'smes',
        icon: Briefcase,
        title: 'For Small Businesses',
        headline: 'Simplify compliance and cash flow',
        description: 'Stop worrying about SARS compliance and late payments. Get a clear view of your business health in real-time.',
        benefits: [
            'Automated VAT calculations & reports',
            'Smart invoicing with payment reminders',
            'Expense tracking & receipt scanning',
            'Cash flow forecasting'
        ],
        color: 'secondary'
    },
    {
        id: 'freelancers',
        icon: User,
        title: 'For Freelancers',
        headline: 'Professional invoicing made easy',
        description: 'Look professional and get paid faster. Manage your income, expenses, and tax obligations from your phone.',
        benefits: [
            'Create professional invoices in seconds',
            'Track billable hours & expenses',
            'Separate personal & business finances',
            'Tax estimation for provisional tax'
        ],
        color: 'accent'
    }
]

export default function SolutionsContent() {
    const [activeTab, setActiveTab] = useState('startups')

    return (
        <div className="flex-1">
            {/* Hero Section */}
            <section className="py-20 lg:py-32 bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
                <div className="container-custom">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-neutral-900 mb-6">
                            Solutions for every stage of
                            <span className="text-gradient-primary"> growth</span>
                        </h1>
                        <p className="text-xl text-neutral-600 leading-relaxed mb-12">
                            Whether you're just starting out or scaling rapidly, TwineCapital adapts to your
                            unique needs with intelligent, AI-powered tools.
                        </p>
                    </div>
                </div>
            </section>

            {/* Interactive Solutions Tabs */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    {/* Tab Navigation */}
                    <div className="flex flex-wrap justify-center gap-4 mb-16">
                        {solutions.map((solution) => {
                            const Icon = solution.icon
                            const isActive = activeTab === solution.id
                            return (
                                <button
                                    key={solution.id}
                                    onClick={() => setActiveTab(solution.id)}
                                    className={`flex items-center gap-3 px-6 py-4 rounded-xl transition-all duration-300 border-2 ${isActive
                                            ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-lg scale-105'
                                            : 'border-neutral-200 bg-white text-neutral-600 hover:border-brand-200 hover:bg-neutral-50'
                                        }`}
                                >
                                    <Icon className={`h-5 w-5 ${isActive ? 'text-brand-600' : 'text-neutral-400'}`} />
                                    <span className="font-semibold text-lg">{solution.title}</span>
                                </button>
                            )
                        })}
                    </div>

                    {/* Tab Content */}
                    <div className="max-w-6xl mx-auto">
                        {solutions.map((solution) => (
                            <div
                                key={solution.id}
                                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-opacity duration-500 ${activeTab === solution.id ? 'block opacity-100' : 'hidden opacity-0'
                                    }`}
                            >
                                <div className="space-y-8 animate-fade-in">
                                    <div className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium border ${solution.color === 'brand' ? 'bg-brand-50 text-brand-700 border-brand-200' :
                                            solution.color === 'secondary' ? 'bg-secondary-50 text-secondary-700 border-secondary-200' :
                                                'bg-accent-50 text-accent-700 border-accent-200'
                                        }`}>
                                        <solution.icon className="h-4 w-4" />
                                        <span>{solution.title}</span>
                                    </div>

                                    <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-900">
                                        {solution.headline}
                                    </h2>
                                    <p className="text-lg text-neutral-600 leading-relaxed">
                                        {solution.description}
                                    </p>

                                    <ul className="space-y-4">
                                        {solution.benefits.map((benefit, index) => (
                                            <li key={index} className="flex items-center gap-3">
                                                <CheckCircle className={`h-5 w-5 flex-shrink-0 ${solution.color === 'brand' ? 'text-brand-500' :
                                                        solution.color === 'secondary' ? 'text-secondary-500' :
                                                            'text-accent-500'
                                                    }`} />
                                                <span className="text-neutral-700">{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="pt-4">
                                        <Link href="/contact" className={`btn-${solution.color === 'brand' ? 'primary' : solution.color === 'secondary' ? 'secondary' : 'accent'} inline-flex items-center gap-2`}>
                                            Get Started
                                            <ArrowRight className="h-4 w-4" />
                                        </Link>
                                    </div>
                                </div>

                                <div className="relative animate-scale-in">
                                    <div className={`aspect-square rounded-2xl bg-gradient-to-br ${solution.color === 'brand' ? 'from-brand-100 to-brand-200' :
                                            solution.color === 'secondary' ? 'from-secondary-100 to-secondary-200' :
                                                'from-accent-100 to-accent-200'
                                        } p-8 flex items-center justify-center`}>
                                        {/* Abstract visual representation */}
                                        <div className="relative w-full h-full bg-white/50 backdrop-blur-sm rounded-xl border border-white/60 shadow-xl p-6 flex flex-col">
                                            <div className="flex items-center gap-4 mb-6 border-b border-neutral-200/50 pb-4">
                                                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${solution.color === 'brand' ? 'bg-brand-500 text-white' :
                                                        solution.color === 'secondary' ? 'bg-secondary-500 text-white' :
                                                            'bg-accent-500 text-white'
                                                    }`}>
                                                    <solution.icon className="h-6 w-6" />
                                                </div>
                                                <div>
                                                    <div className="font-bold text-neutral-900">{solution.title} Dashboard</div>
                                                    <div className="text-sm text-neutral-500">Real-time Overview</div>
                                                </div>
                                            </div>

                                            <div className="space-y-4 flex-1">
                                                <div className="h-24 bg-white rounded-lg shadow-sm p-4">
                                                    <div className="h-2 w-24 bg-neutral-200 rounded mb-2"></div>
                                                    <div className="h-8 w-32 bg-neutral-100 rounded"></div>
                                                </div>
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div className="h-24 bg-white rounded-lg shadow-sm p-4"></div>
                                                    <div className="h-24 bg-white rounded-lg shadow-sm p-4"></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Common Features */}
            <section className="py-20 bg-neutral-50">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-900 mb-6">
                            Powered by Intelligence
                        </h2>
                        <p className="text-lg text-neutral-600">
                            Every solution is backed by our core AI technology
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-200">
                            <Zap className="h-10 w-10 text-brand-500 mb-6" />
                            <h3 className="text-xl font-bold mb-3">AI Automation</h3>
                            <p className="text-neutral-600">
                                Reduce manual data entry by up to 90% with intelligent categorization.
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-200">
                            <Shield className="h-10 w-10 text-secondary-500 mb-6" />
                            <h3 className="text-xl font-bold mb-3">Bank-Grade Security</h3>
                            <p className="text-neutral-600">
                                Your financial data is protected by enterprise-level encryption.
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-200">
                            <Smartphone className="h-10 w-10 text-accent-500 mb-6" />
                            <h3 className="text-xl font-bold mb-3">Mobile First</h3>
                            <p className="text-neutral-600">
                                Manage your business from anywhere with our powerful mobile app.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="bg-gradient-to-br from-brand-900 to-neutral-900 rounded-3xl p-12 text-center text-white overflow-hidden relative">
                        <div className="relative z-10">
                            <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-6">
                                Ready to transform your accounting?
                            </h2>
                            <p className="text-xl text-neutral-300 mb-8 max-w-2xl mx-auto">
                                Join thousands of South African businesses growing with TwineCapital.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link href="/contact" className="btn-primary px-8 py-4 text-lg">
                                    Start Free Trial
                                </Link>
                                <Link href="/contact" className="px-8 py-4 text-lg font-semibold text-white border border-white/20 rounded-lg hover:bg-white/10 transition-colors">
                                    Talk to Sales
                                </Link>
                            </div>
                        </div>

                        {/* Decorative background elements */}
                        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                            <div className="absolute top-0 left-0 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
                            <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary-500/10 rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2"></div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
