'use client'

import { ArrowRight, Quote, TrendingUp, Clock, DollarSign } from 'lucide-react'
import Link from 'next/link'

const caseStudies = [
    {
        id: 'tech-startup',
        company: 'TechFlow Solutions',
        industry: 'Software Development',
        title: 'How TechFlow saved 20 hours/week on invoicing',
        description: 'A growing dev shop in Cape Town was drowning in manual spreadsheets. TwineCapital automated their entire billing cycle.',
        metrics: [
            { label: 'Time Saved', value: '20 hrs/wk', icon: Clock },
            { label: 'Revenue Recovery', value: '15%', icon: DollarSign },
            { label: 'Faster Payments', value: '3x', icon: TrendingUp }
        ],
        quote: "TwineCapital didn't just organize our finances; it gave us our weekends back. The automated follow-ups are a game changer.",
        author: 'Sarah Jenkins, CEO',
        color: 'brand'
    },
    {
        id: 'creative-agency',
        company: 'PixelPerfect Design',
        industry: 'Creative Agency',
        title: 'From chaotic receipts to audit-ready in clicks',
        description: 'PixelPerfect struggled with tracking expenses across multiple projects. Our AI categorization solved their tax season nightmare.',
        metrics: [
            { label: 'Expenses Tracked', value: '100%', icon: CheckCircle },
            { label: 'Audit Prep Time', value: '-90%', icon: Clock },
            { label: 'Tax Savings', value: 'R 45k', icon: DollarSign }
        ],
        quote: "I used to dread tax season. Now, I just export a report from TwineCapital and send it to my accountant. It's that simple.",
        author: 'David Ngugi, Founder',
        color: 'secondary'
    },
    {
        id: 'freelance-consultant',
        company: 'Nomad Consulting',
        industry: 'Management Consulting',
        title: 'Professional invoicing for the modern consultant',
        description: 'Managing international clients was a headache until Nomad Consulting switched to TwineCapital for multi-currency support.',
        metrics: [
            { label: 'Currencies', value: '5+', icon: Globe },
            { label: 'Admin Time', value: '< 1hr/mo', icon: Clock },
            { label: 'Client Satisfaction', value: '10/10', icon: Star }
        ],
        quote: "The multi-currency support is flawless. I bill in USD, GBP, and ZAR, and TwineCapital handles the conversions automatically.",
        author: 'Michelle Venter, Consultant',
        color: 'accent'
    }
]

import { CheckCircle, Globe, Star } from 'lucide-react'

export default function CaseStudiesContent() {
    return (
        <div className="flex-1">
            {/* Hero Section */}
            <section className="py-20 lg:py-32 bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
                <div className="container-custom">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-neutral-900 mb-6">
                            Success stories from
                            <span className="text-gradient-secondary"> real businesses</span>
                        </h1>
                        <p className="text-xl text-neutral-600 leading-relaxed mb-8">
                            See how companies across South Africa are transforming their financial operations with TwineCapital.
                        </p>
                    </div>
                </div>
            </section>

            {/* Case Studies Grid */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="space-y-24">
                        {caseStudies.map((study, index) => {
                            const isEven = index % 2 === 0
                            return (
                                <div key={study.id} className={`flex flex-col lg:flex-row gap-12 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                                    {/* Content */}
                                    <div className="flex-1 space-y-6">
                                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 text-neutral-600 text-sm font-medium">
                                            {study.industry}
                                        </div>
                                        <h2 className="text-3xl font-bold font-heading text-neutral-900">
                                            {study.title}
                                        </h2>
                                        <p className="text-lg text-neutral-600 leading-relaxed">
                                            {study.description}
                                        </p>

                                        <div className="bg-neutral-50 p-6 rounded-xl border-l-4 border-brand-500 italic text-neutral-700 relative">
                                            <Quote className="absolute top-4 right-4 h-8 w-8 text-neutral-200" />
                                            <p className="mb-4 relative z-10">"{study.quote}"</p>
                                            <div className="font-semibold not-italic text-neutral-900">— {study.author}</div>
                                            <div className="text-sm text-neutral-500">{study.company}</div>
                                        </div>

                                        <div className="pt-4">
                                            <Link href="/contact" className="btn-secondary inline-flex items-center gap-2">
                                                Start your success story
                                                <ArrowRight className="h-4 w-4" />
                                            </Link>
                                        </div>
                                    </div>

                                    {/* Metrics Card */}
                                    <div className="flex-1 w-full max-w-md lg:max-w-none">
                                        <div className={`bg-gradient-to-br ${study.color === 'brand' ? 'from-brand-500 to-brand-700' :
                                                study.color === 'secondary' ? 'from-secondary-500 to-secondary-700' :
                                                    'from-accent-500 to-accent-700'
                                            } rounded-2xl p-8 text-white shadow-xl transform hover:scale-105 transition-transform duration-300`}>
                                            <h3 className="text-xl font-bold mb-8 border-b border-white/20 pb-4">Key Results</h3>
                                            <div className="grid grid-cols-1 gap-6">
                                                {study.metrics.map((metric, i) => {
                                                    const Icon = metric.icon
                                                    return (
                                                        <div key={i} className="flex items-center gap-4">
                                                            <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                                                                <Icon className="h-6 w-6 text-white" />
                                                            </div>
                                                            <div>
                                                                <div className="text-3xl font-bold">{metric.value}</div>
                                                                <div className="text-white/80 text-sm">{metric.label}</div>
                                                            </div>
                                                        </div>
                                                    )
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-neutral-900 text-white">
                <div className="container-custom text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-6">
                        Join the success stories
                    </h2>
                    <p className="text-xl text-neutral-400 mb-8 max-w-2xl mx-auto">
                        Stop managing spreadsheets and start managing your business.
                    </p>
                    <Link href="/contact" className="btn-primary px-8 py-4 text-lg">
                        Get Started Free
                    </Link>
                </div>
            </section>
        </div>
    )
}
