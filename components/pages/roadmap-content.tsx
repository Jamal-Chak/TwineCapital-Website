'use client'

import { CheckCircle, Circle, Clock, Rocket, Star } from 'lucide-react'

const roadmapItems = [
    {
        quarter: 'Q4 2024',
        title: 'Foundation & Beta',
        status: 'completed',
        items: [
            'Core accounting engine development',
            'Secure authentication system',
            'Basic invoicing & expense tracking',
            'Private beta launch with 50 users'
        ]
    },
    {
        quarter: 'Q1 2025',
        title: 'Launch & Growth',
        status: 'current',
        items: [
            'Public launch in South Africa',
            'Integration with major SA banks',
            'AI-powered expense categorization',
            'Mobile app beta release (iOS & Android)'
        ]
    },
    {
        quarter: 'Q2 2025',
        title: 'Advanced Features',
        status: 'upcoming',
        items: [
            'Payroll integration',
            'Multi-currency support expansion',
            'Advanced tax reporting & filing',
            'API access for developers'
        ]
    },
    {
        quarter: 'Q3 2025',
        title: 'Scaling & Enterprise',
        status: 'upcoming',
        items: [
            'Enterprise role-based access',
            'White-label solutions for accountants',
            'Expansion to other African markets',
            'AI financial forecasting'
        ]
    }
]

export default function RoadmapContent() {
    return (
        <div className="flex-1">
            {/* Hero Section */}
            <section className="py-20 lg:py-32 bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
                <div className="container-custom">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-neutral-900 mb-6">
                            Building the future of
                            <span className="text-gradient-primary"> financial tech</span>
                        </h1>
                        <p className="text-xl text-neutral-600 leading-relaxed mb-8">
                            Transparency is at our core. See where we've been and where we're heading next.
                        </p>
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <div className="relative">
                            {/* Vertical Line */}
                            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-neutral-200 md:left-1/2 md:-ml-0.5"></div>

                            {roadmapItems.map((phase, index) => {
                                const isLeft = index % 2 === 0
                                const isCompleted = phase.status === 'completed'
                                const isCurrent = phase.status === 'current'

                                return (
                                    <div key={index} className={`relative mb-16 md:mb-24 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'} md:w-1/2 ml-16 md:ml-0`}>
                                        {/* Timeline Dot */}
                                        <div className={`absolute top-0 -left-[41px] md:left-auto md:right-auto ${isLeft ? 'md:-right-[21px]' : 'md:-left-[21px]'} w-10 h-10 rounded-full border-4 border-white shadow-md flex items-center justify-center z-10 ${isCompleted ? 'bg-green-500' : isCurrent ? 'bg-brand-600' : 'bg-neutral-200'
                                            }`}>
                                            {isCompleted ? (
                                                <CheckCircle className="h-5 w-5 text-white" />
                                            ) : isCurrent ? (
                                                <Rocket className="h-5 w-5 text-white" />
                                            ) : (
                                                <Clock className="h-5 w-5 text-neutral-500" />
                                            )}
                                        </div>

                                        {/* Content Card */}
                                        <div className={`bg-white p-8 rounded-2xl shadow-sm border border-neutral-200 hover:shadow-md transition-shadow duration-300 relative ${isCurrent ? 'ring-2 ring-brand-500 ring-offset-2' : ''}`}>
                                            {isCurrent && (
                                                <div className="absolute -top-3 right-4 bg-brand-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                                                    Current Focus
                                                </div>
                                            )}

                                            <div className="text-sm font-bold text-brand-600 mb-2">{phase.quarter}</div>
                                            <h3 className="text-2xl font-bold text-neutral-900 mb-4">{phase.title}</h3>

                                            <ul className={`space-y-3 ${isLeft ? 'md:items-end' : 'md:items-start'} flex flex-col`}>
                                                {phase.items.map((item, i) => (
                                                    <li key={i} className="flex items-center gap-2 text-neutral-600">
                                                        {isLeft ? (
                                                            <>
                                                                <span className="md:order-2">{item}</span>
                                                                <Circle className="h-2 w-2 fill-neutral-400 text-neutral-400 md:order-1 flex-shrink-0" />
                                                            </>
                                                        ) : (
                                                            <>
                                                                <Circle className="h-2 w-2 fill-neutral-400 text-neutral-400 flex-shrink-0" />
                                                                <span>{item}</span>
                                                            </>
                                                        )}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* Feature Request CTA */}
            <section className="py-20 bg-neutral-50">
                <div className="container-custom text-center">
                    <div className="max-w-2xl mx-auto">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-100 rounded-full mb-6">
                            <Star className="h-8 w-8 text-brand-600" />
                        </div>
                        <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">
                            Have a feature in mind?
                        </h2>
                        <p className="text-lg text-neutral-600 mb-8">
                            We build for you. Let us know what features would make your life easier.
                        </p>
                        <a href="/contact" className="btn-secondary px-8 py-4">
                            Submit Feature Request
                        </a>
                    </div>
                </div>
            </section>
        </div>
    )
}
