'use client'

import { ArrowRight, TrendingUp, Users, ShieldCheck, Globe, Zap, Target, BarChart3 } from 'lucide-react'
import Link from 'next/link'

export default function DeckContent() {
    return (
        <div className="flex-1 bg-neutral-900 text-white">
            {/* Slide 1: Title */}
            <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-900/40 via-neutral-900 to-neutral-900" />
                <div className="container-custom relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-4 py-2 text-sm font-medium text-brand-400 border border-brand-500/20 mb-8">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
                        </span>
                        Seed Round 2025
                    </div>
                    <h1 className="text-5xl sm:text-7xl font-bold font-heading mb-6 tracking-tight">
                        TwineCapital
                    </h1>
                    <p className="text-2xl sm:text-3xl text-neutral-400 mb-12 max-w-3xl mx-auto font-light">
                        AI-Powered Accounting for the <span className="text-white font-medium">African Economy</span>
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="#problem" className="btn-primary px-8 py-4 text-lg">
                            View Deck
                        </Link>
                    </div>
                </div>
            </section>

            {/* Slide 2: The Problem */}
            <section id="problem" className="py-24 bg-neutral-900 border-t border-neutral-800">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-brand-500 font-bold tracking-wider uppercase mb-4">The Problem</h2>
                            <h3 className="text-3xl sm:text-4xl font-bold font-heading mb-6">
                                African SMEs are underserved by global accounting giants.
                            </h3>
                            <div className="space-y-6 text-lg text-neutral-400">
                                <p>
                                    <strong className="text-white">Too Complex:</strong> Global tools like Xero and QuickBooks are built for accountants, not business owners.
                                </p>
                                <p>
                                    <strong className="text-white">Too Expensive:</strong> Dollar-based pricing is volatile and unaffordable for many emerging market businesses.
                                </p>
                                <p>
                                    <strong className="text-white">Lacking Context:</strong> No native integration with local banks, tax authorities (SARS), or payment gateways.
                                </p>
                            </div>
                        </div>
                        <div className="bg-neutral-800 rounded-2xl p-8 border border-neutral-700">
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 p-4 bg-red-500/10 rounded-lg border border-red-500/20">
                                    <div className="text-red-500 font-bold text-xl">85%</div>
                                    <div className="text-neutral-300">of African SMEs still use spreadsheets or paper.</div>
                                </div>
                                <div className="flex items-center gap-4 p-4 bg-red-500/10 rounded-lg border border-red-500/20">
                                    <div className="text-red-500 font-bold text-xl">40%</div>
                                    <div className="text-neutral-300">fail in year 1 due to poor financial management.</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Slide 3: The Solution */}
            <section className="py-24 bg-neutral-800">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-brand-500 font-bold tracking-wider uppercase mb-4">The Solution</h2>
                        <h3 className="text-3xl sm:text-4xl font-bold font-heading mb-6">
                            Intelligent, Hyper-Local Accounting
                        </h3>
                        <p className="text-xl text-neutral-400">
                            We automate the boring stuff so African entrepreneurs can focus on growth.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-neutral-900 p-8 rounded-2xl border border-neutral-700">
                            <Zap className="h-10 w-10 text-brand-500 mb-6" />
                            <h4 className="text-xl font-bold mb-3">AI Automation</h4>
                            <p className="text-neutral-400">
                                Smart categorization, receipt scanning, and anomaly detection reduce manual work by 90%.
                            </p>
                        </div>
                        <div className="bg-neutral-900 p-8 rounded-2xl border border-neutral-700">
                            <Globe className="h-10 w-10 text-secondary-500 mb-6" />
                            <h4 className="text-xl font-bold mb-3">Hyper-Local</h4>
                            <p className="text-neutral-400">
                                Built-in SARS compliance, local bank feeds, and mobile money integration.
                            </p>
                        </div>
                        <div className="bg-neutral-900 p-8 rounded-2xl border border-neutral-700">
                            <Users className="h-10 w-10 text-accent-500 mb-6" />
                            <h4 className="text-xl font-bold mb-3">Accessible</h4>
                            <p className="text-neutral-400">
                                Mobile-first design and affordable local currency pricing.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Slide 4: Market Opportunity */}
            <section className="py-24 bg-neutral-900 border-t border-neutral-800">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-brand-500 font-bold tracking-wider uppercase mb-4">Market Opportunity</h2>
                            <h3 className="text-3xl sm:text-4xl font-bold font-heading mb-6">
                                The African Fintech Boom
                            </h3>
                            <p className="text-lg text-neutral-400 mb-8">
                                The African digital economy is projected to reach $712 billion by 2050.
                                SME digitization is the next major frontier after payments.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-3 text-neutral-300">
                                    <Target className="h-5 w-5 text-brand-500" />
                                    <span>44 Million SMEs in Sub-Saharan Africa</span>
                                </li>
                                <li className="flex items-center gap-3 text-neutral-300">
                                    <Target className="h-5 w-5 text-brand-500" />
                                    <span>$20B+ Addressable Market for B2B SaaS</span>
                                </li>
                                <li className="flex items-center gap-3 text-neutral-300">
                                    <Target className="h-5 w-5 text-brand-500" />
                                    <span>Rapid Mobile Internet Adoption</span>
                                </li>
                            </ul>
                        </div>
                        <div className="relative">
                            {/* Visual representation of market growth */}
                            <div className="bg-gradient-to-br from-brand-900 to-neutral-900 p-8 rounded-2xl border border-neutral-700">
                                <div className="flex items-end gap-4 h-64">
                                    <div className="w-1/4 bg-neutral-700 rounded-t-lg h-[30%] relative group">
                                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity">2020</div>
                                    </div>
                                    <div className="w-1/4 bg-neutral-600 rounded-t-lg h-[50%] relative group">
                                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity">2022</div>
                                    </div>
                                    <div className="w-1/4 bg-brand-700 rounded-t-lg h-[75%] relative group">
                                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity">2024</div>
                                    </div>
                                    <div className="w-1/4 bg-brand-500 rounded-t-lg h-[100%] relative group">
                                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-white font-bold">2030</div>
                                    </div>
                                </div>
                                <div className="mt-4 text-center text-neutral-400">Projected Digital Economy Growth</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Slide 5: Traction */}
            <section className="py-24 bg-neutral-800">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-brand-500 font-bold tracking-wider uppercase mb-4">Traction</h2>
                        <h3 className="text-3xl sm:text-4xl font-bold font-heading">
                            Early Signs of Product-Market Fit
                        </h3>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="text-center">
                            <div className="text-4xl font-bold text-white mb-2">500+</div>
                            <div className="text-neutral-400">Active Users</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-white mb-2">R 2.5M+</div>
                            <div className="text-neutral-400">Invoices Processed</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-white mb-2">15%</div>
                            <div className="text-neutral-400">MoM Growth</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-white mb-2">4.9/5</div>
                            <div className="text-neutral-400">User Rating</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Slide 6: The Ask */}
            <section className="py-24 bg-gradient-to-br from-brand-900 to-neutral-900 text-white">
                <div className="container-custom text-center">
                    <h2 className="text-brand-400 font-bold tracking-wider uppercase mb-4">The Ask</h2>
                    <h3 className="text-3xl sm:text-4xl font-bold font-heading mb-8">
                        Raising Seed Round
                    </h3>
                    <p className="text-xl text-neutral-300 max-w-2xl mx-auto mb-12">
                        We are raising capital to accelerate product development, expand our engineering team,
                        and capture the South African market.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16">
                        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                            <div className="text-2xl font-bold mb-2">Product</div>
                            <p className="text-neutral-400 text-sm">Mobile app launch & AI features</p>
                        </div>
                        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                            <div className="text-2xl font-bold mb-2">Growth</div>
                            <p className="text-neutral-400 text-sm">Sales team & marketing</p>
                        </div>
                        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                            <div className="text-2xl font-bold mb-2">Team</div>
                            <p className="text-neutral-400 text-sm">Key engineering hires</p>
                        </div>
                    </div>

                    <Link href="/contact" className="btn-primary px-8 py-4 text-lg inline-flex items-center gap-2">
                        Contact Founder
                        <ArrowRight className="h-5 w-5" />
                    </Link>
                </div>
            </section>
        </div>
    )
}
