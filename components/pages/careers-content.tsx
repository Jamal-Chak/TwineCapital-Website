'use client'

import { Heart, Zap, Globe, Coffee, ArrowRight, MapPin, Clock } from 'lucide-react'
import Link from 'next/link'

const benefits = [
    {
        icon: Globe,
        title: 'Remote-First',
        description: 'Work from anywhere in South Africa (or the world). We focus on output, not hours in a chair.'
    },
    {
        icon: Heart,
        title: 'Health & Wellness',
        description: 'Comprehensive medical aid contributions and mental health support days.'
    },
    {
        icon: Zap,
        title: 'Latest Tech',
        description: 'MacBook Pro, 4K monitor, and a budget for your home office setup.'
    },
    {
        icon: Coffee,
        title: 'Continuous Learning',
        description: 'Annual budget for courses, conferences, and books to help you grow.'
    }
]

const positions = [
    {
        id: 1,
        title: 'Senior Full Stack Engineer',
        department: 'Engineering',
        location: 'Remote (SA)',
        type: 'Full-time',
        link: '#'
    },
    {
        id: 2,
        title: 'Product Designer (UI/UX)',
        department: 'Product',
        location: 'Cape Town / Remote',
        type: 'Full-time',
        link: '#'
    },
    {
        id: 3,
        title: 'Sales Development Rep',
        department: 'Sales',
        location: 'Johannesburg',
        type: 'Full-time',
        link: '#'
    },
    {
        id: 4,
        title: 'Content Marketing Manager',
        department: 'Marketing',
        location: 'Remote',
        type: 'Contract',
        link: '#'
    }
]

export default function CareersContent() {
    return (
        <div className="flex-1">
            {/* Hero Section */}
            <section className="py-20 lg:py-32 bg-white text-center">
                <div className="container-custom">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-neutral-900 mb-6">
                        Build the future of
                        <span className="text-gradient-primary"> African Finance</span>
                    </h1>
                    <p className="text-xl text-neutral-600 leading-relaxed max-w-2xl mx-auto mb-12">
                        We're a team of dreamers, doers, and problem solvers on a mission to empower
                        millions of African businesses. Join us.
                    </p>
                    <Link href="#positions" className="btn-primary px-8 py-4 text-lg">
                        View Open Roles
                    </Link>
                </div>
            </section>

            {/* Culture/Benefits Section */}
            <section className="py-20 bg-neutral-50">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">Why TwineCapital?</h2>
                        <p className="text-neutral-600">More than just a job. It's a place to grow.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100 text-center hover:-translate-y-1 transition-transform duration-300">
                                <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 mx-auto mb-6">
                                    <benefit.icon className="h-6 w-6" />
                                </div>
                                <h3 className="text-lg font-bold text-neutral-900 mb-3">{benefit.title}</h3>
                                <p className="text-neutral-600 text-sm">
                                    {benefit.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Open Positions */}
            <section id="positions" className="py-20 bg-white">
                <div className="container-custom">
                    <div className="flex items-center justify-between mb-12">
                        <h2 className="text-3xl font-bold font-heading text-neutral-900">Open Positions</h2>
                        <div className="text-sm text-neutral-500">
                            Showing {positions.length} roles
                        </div>
                    </div>

                    <div className="space-y-4">
                        {positions.map((position) => (
                            <div key={position.id} className="group flex flex-col md:flex-row items-center justify-between p-6 bg-white border border-neutral-200 rounded-xl hover:border-brand-300 hover:shadow-md transition-all">
                                <div className="mb-4 md:mb-0 text-center md:text-left">
                                    <h3 className="text-xl font-bold text-neutral-900 group-hover:text-brand-600 transition-colors">
                                        {position.title}
                                    </h3>
                                    <div className="flex items-center gap-4 mt-2 text-sm text-neutral-500 justify-center md:justify-start">
                                        <span className="font-medium text-neutral-700">{position.department}</span>
                                        <span>•</span>
                                        <div className="flex items-center gap-1">
                                            <MapPin className="h-3 w-3" />
                                            {position.location}
                                        </div>
                                        <span>•</span>
                                        <div className="flex items-center gap-1">
                                            <Clock className="h-3 w-3" />
                                            {position.type}
                                        </div>
                                    </div>
                                </div>
                                <Link href="/contact" className="btn-secondary group-hover:bg-brand-50 group-hover:text-brand-700 group-hover:border-brand-200">
                                    Apply Now
                                </Link>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center bg-neutral-50 p-8 rounded-2xl border border-dashed border-neutral-300">
                        <h3 className="text-lg font-bold text-neutral-900 mb-2">Don't see your role?</h3>
                        <p className="text-neutral-600 mb-4">
                            We're always looking for talented people. Send us your CV and tell us how you can help.
                        </p>
                        <Link href="mailto:careers@twinecapital.com" className="text-brand-600 font-medium hover:underline">
                            Email careers@twinecapital.com
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
