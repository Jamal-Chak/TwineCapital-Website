'use client'

import { Shield, Lock, Server, FileCheck, Eye, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react'
import Link from 'next/link'

const securityFeatures = [
    {
        icon: Lock,
        title: 'Bank-Grade Encryption',
        description: 'We use 256-bit AES encryption to protect your data at rest and TLS 1.3 for data in transit. This is the same level of security used by major banks.'
    },
    {
        icon: Server,
        title: 'Secure Infrastructure',
        description: 'Our servers are hosted in world-class data centers with 24/7 physical security, biometric access controls, and redundant power systems.'
    },
    {
        icon: FileCheck,
        title: 'POPIA Compliant',
        description: 'We are fully compliant with the Protection of Personal Information Act (POPIA), ensuring your personal and business data is handled lawfully.'
    },
    {
        icon: Eye,
        title: 'Continuous Monitoring',
        description: 'Our security team monitors our systems 24/7 for suspicious activity. We perform regular penetration testing and vulnerability assessments.'
    },
    {
        icon: RefreshCw,
        title: 'Automated Backups',
        description: 'Your data is backed up automatically every hour. We maintain redundant copies in geographically separated locations to prevent data loss.'
    },
    {
        icon: Shield,
        title: 'Access Control',
        description: 'Strict role-based access control (RBAC) ensures that only authorized personnel can access sensitive system components.'
    }
]

export default function SecurityContent() {
    return (
        <div className="flex-1">
            {/* Hero Section */}
            <section className="py-20 lg:py-32 bg-neutral-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-brand-900/20 via-neutral-900 to-neutral-900" />
                <div className="container-custom relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 rounded-full bg-green-500/10 px-4 py-2 text-sm font-medium text-green-400 border border-green-500/20 mb-8">
                            <Shield className="h-4 w-4" />
                            <span>Bank-Grade Security</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading mb-6">
                            Your data security is our
                            <span className="text-brand-500"> top priority</span>
                        </h1>
                        <p className="text-xl text-neutral-400 leading-relaxed max-w-2xl mx-auto">
                            We employ rigorous security measures and industry best practices to ensure your
                            financial information remains safe, private, and accessible only to you.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Features Grid */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {securityFeatures.map((feature, index) => (
                            <div key={index} className="p-8 rounded-2xl bg-neutral-50 border border-neutral-100 hover:shadow-lg transition-shadow duration-300">
                                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 text-brand-600">
                                    <feature.icon className="h-6 w-6" />
                                </div>
                                <h3 className="text-xl font-bold text-neutral-900 mb-3">{feature.title}</h3>
                                <p className="text-neutral-600 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Compliance Section */}
            <section className="py-20 bg-neutral-50 border-y border-neutral-200">
                <div className="container-custom">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2">
                            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-900 mb-6">
                                Compliance & Regulations
                            </h2>
                            <p className="text-lg text-neutral-600 mb-8">
                                We understand the importance of regulatory compliance in the financial sector.
                                TwineCapital is built to meet the strict standards of South African and international laws.
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-neutral-900">POPIA Compliant</h4>
                                        <p className="text-neutral-600 text-sm">We strictly adhere to the Protection of Personal Information Act to safeguard your privacy.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-neutral-900">SARS Ready</h4>
                                        <p className="text-neutral-600 text-sm">Our systems are updated regularly to align with the latest SARS tax requirements.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-neutral-900">GDPR Aligned</h4>
                                        <p className="text-neutral-600 text-sm">For our international users, we follow GDPR principles for data protection.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:w-1/2">
                            <div className="bg-white p-8 rounded-2xl shadow-lg border border-neutral-100">
                                <div className="flex items-center gap-3 mb-6">
                                    <AlertCircle className="h-6 w-6 text-brand-500" />
                                    <h3 className="text-xl font-bold text-neutral-900">Report a Vulnerability</h3>
                                </div>
                                <p className="text-neutral-600 mb-6">
                                    We value the contribution of the security community. If you discover a security vulnerability,
                                    please report it to us immediately.
                                </p>
                                <Link href="/contact" className="btn-secondary w-full justify-center">
                                    Contact Security Team
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Badge Section */}
            <section className="py-16 bg-white">
                <div className="container-custom text-center">
                    <p className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-8">
                        Trusted by businesses across Africa
                    </p>
                    <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale">
                        {/* Placeholders for trust badges/logos */}
                        <div className="h-12 w-32 bg-neutral-200 rounded"></div>
                        <div className="h-12 w-32 bg-neutral-200 rounded"></div>
                        <div className="h-12 w-32 bg-neutral-200 rounded"></div>
                        <div className="h-12 w-32 bg-neutral-200 rounded"></div>
                    </div>
                </div>
            </section>
        </div>
    )
}
