'use client'

import Link from 'next/link'
import { Shield, CheckCircle, Mail, FileText } from 'lucide-react'

export default function GdprContent() {
    return (
        <div className="flex-1">
            {/* Hero Section */}
            <section className="py-20 lg:py-32 bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-600 border border-brand-100 mb-6">
                            <Shield className="h-4 w-4" />
                            GDPR Compliant
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-neutral-900 mb-6">
                            GDPR Compliance
                        </h1>
                        <p className="text-lg text-neutral-600 leading-relaxed">
                            TwineCapital is committed to protecting your data rights under the General Data Protection Regulation (GDPR).
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-16 bg-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">

                        {/* Our Commitment */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-6">Our Commitment to GDPR</h2>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                The General Data Protection Regulation (GDPR) is a European Union regulation that governs how organizations handle personal data. Even though TwineCapital is based in South Africa, we serve customers across borders and are committed to GDPR compliance to protect all our users' privacy rights.
                            </p>
                            <div className="grid md:grid-cols-3 gap-6 mt-8">
                                <div className="text-center">
                                    <div className="w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Shield className="h-8 w-8 text-brand-600" />
                                    </div>
                                    <h3 className="font-semibold text-neutral-900 mb-2">Data Protection</h3>
                                    <p className="text-sm text-neutral-600">Robust security measures</p>
                                </div>
                                <div className="text-center">
                                    <div className="w-16 h-16 bg-secondary-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle className="h-8 w-8 text-secondary-600" />
                                    </div>
                                    <h3 className="font-semibold text-neutral-900 mb-2">Transparency</h3>
                                    <p className="text-sm text-neutral-600">Clear data practices</p>
                                </div>
                                <div className="text-center">
                                    <div className="w-16 h-16 bg-accent-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <FileText className="h-8 w-8 text-accent-600" />
                                    </div>
                                    <h3 className="font-semibold text-neutral-900 mb-2">Your Rights</h3>
                                    <p className="text-sm text-neutral-600">Full control over your data</p>
                                </div>
                            </div>
                        </div>

                        {/* Your GDPR Rights */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-6">Your Rights Under GDPR</h2>
                            <p className="text-neutral-700 leading-relaxed mb-6">
                                Under GDPR, you have the following rights regarding your personal data:
                            </p>

                            <div className="space-y-4">
                                <div className="card">
                                    <div className="flex items-start gap-4">
                                        <CheckCircle className="h-6 w-6 text-brand-600 flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-semibold text-neutral-900 mb-2">Right to Access</h3>
                                            <p className="text-neutral-700 text-sm">
                                                You can request a copy of all personal data we hold about you. We'll provide this in a structured, commonly used format.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="card">
                                    <div className="flex items-start gap-4">
                                        <CheckCircle className="h-6 w-6 text-brand-600 flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-semibold text-neutral-900 mb-2">Right to Rectification</h3>
                                            <p className="text-neutral-700 text-sm">
                                                You can correct any inaccurate or incomplete personal data we hold about you.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="card">
                                    <div className="flex items-start gap-4">
                                        <CheckCircle className="h-6 w-6 text-brand-600 flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-semibold text-neutral-900 mb-2">Right to Erasure ("Right to be Forgotten")</h3>
                                            <p className="text-neutral-700 text-sm">
                                                You can request deletion of your personal data in certain circumstances, unless we have a legal obligation to retain it.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="card">
                                    <div className="flex items-start gap-4">
                                        <CheckCircle className="h-6 w-6 text-brand-600 flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-semibold text-neutral-900 mb-2">Right to Restriction of Processing</h3>
                                            <p className="text-neutral-700 text-sm">
                                                You can request that we limit how we use your data in certain situations.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="card">
                                    <div className="flex items-start gap-4">
                                        <CheckCircle className="h-6 w-6 text-brand-600 flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-semibold text-neutral-900 mb-2">Right to Data Portability</h3>
                                            <p className="text-neutral-700 text-sm">
                                                You can receive your data in a machine-readable format and transfer it to another service provider.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="card">
                                    <div className="flex items-start gap-4">
                                        <CheckCircle className="h-6 w-6 text-brand-600 flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-semibold text-neutral-900 mb-2">Right to Object</h3>
                                            <p className="text-neutral-700 text-sm">
                                                You can object to us processing your data for direct marketing, legitimate interests, or research purposes.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="card">
                                    <div className="flex items-start gap-4">
                                        <CheckCircle className="h-6 w-6 text-brand-600 flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-semibold text-neutral-900 mb-2">Right to Withdraw Consent</h3>
                                            <p className="text-neutral-700 text-sm">
                                                Where we rely on consent to process your data, you can withdraw that consent at any time.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="card">
                                    <div className="flex items-start gap-4">
                                        <CheckCircle className="h-6 w-6 text-brand-600 flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-semibold text-neutral-900 mb-2">Right to Lodge a Complaint</h3>
                                            <p className="text-neutral-700 text-sm">
                                                You can file a complaint with your local data protection authority if you believe we've violated your rights.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* How to Exercise Rights */}
                        <div className="mb-12">
                            <div className="flex items-start gap-3 mb-4">
                                <Mail className="h-6 w-6 text-brand-600 flex-shrink-0 mt-1" />
                                <h2 className="text-3xl font-bold font-heading text-neutral-900">How to Exercise Your Rights</h2>
                            </div>

                            <p className="text-neutral-700 leading-relaxed mb-6">
                                To exercise any of your GDPR rights, please contact us using the details below. We will respond within 30 days.
                            </p>

                            <div className="bg-brand-50 p-6 rounded-lg border border-brand-100">
                                <h3 className="font-semibold text-brand-900 mb-4">Contact Our Data Protection Officer</h3>
                                <div className="space-y-2 text-neutral-700">
                                    <p><strong>Email:</strong> <a href="mailto:dpo@twinecapital.com" className="text-brand-600 hover:underline">dpo@twinecapital.com</a></p>
                                    <p><strong>Privacy Team:</strong> <a href="mailto:privacy@twinecapital.com" className="text-brand-600 hover:underline">privacy@twinecapital.com</a></p>
                                    <p><strong>Address:</strong> TwineCapital (Pty) Ltd, Cape Town, South Africa</p>
                                </div>
                            </div>

                            <div className="mt-6 bg-neutral-100 p-6 rounded-lg">
                                <h4 className="font-semibold text-neutral-900 mb-3">What We Need From You</h4>
                                <p className="text-neutral-700 text-sm mb-3">
                                    To verify your identity and protect your data, we may ask you to provide:
                                </p>
                                <ul className="list-disc pl-6 space-y-1 text-neutral-700 text-sm">
                                    <li>Your full name and email address associated with your account</li>
                                    <li>Specific details about the information you're requesting</li>
                                    <li>Proof of identity (in some cases)</li>
                                </ul>
                            </div>
                        </div>

                        {/* Data Protection Measures */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-6">Our GDPR-Compliant Practices</h2>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="card">
                                    <h3 className="font-semibold text-neutral-900 mb-3">Data Minimization</h3>
                                    <p className="text-sm text-neutral-700">
                                        We only collect data that is necessary for providing our services.
                                    </p>
                                </div>

                                <div className="card">
                                    <h3 className="font-semibold text-neutral-900 mb-3">Purpose Limitation</h3>
                                    <p className="text-sm text-neutral-700">
                                        We use your data only for the purposes we disclosed when collecting it.
                                    </p>
                                </div>

                                <div className="card">
                                    <h3 className="font-semibold text-neutral-900 mb-3">Storage Limitation</h3>
                                    <p className="text-sm text-neutral-700">
                                        We retain data only as long as necessary for our purposes or legal requirements.
                                    </p>
                                </div>

                                <div className="card">
                                    <h3 className="font-semibold text-neutral-900 mb-3">Security Measures</h3>
                                    <p className="text-sm text-neutral-700">
                                        We implement appropriate technical and organizational security measures.
                                    </p>
                                </div>

                                <div className="card">
                                    <h3 className="font-semibold text-neutral-900 mb-3">Accountability</h3>
                                    <p className="text-sm text-neutral-700">
                                        We maintain records of our data processing activities and privacy impact assessments.
                                    </p>
                                </div>

                                <div className="card">
                                    <h3 className="font-semibold text-neutral-900 mb-3">Data Breach Notification</h3>
                                    <p className="text-sm text-neutral-700">
                                        We have procedures to detect, report, and investigate data breaches within 72 hours.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* International Transfers */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">International Data Transfers</h2>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                When we transfer personal data outside the European Economic Area (EEA), we ensure appropriate safeguards are in place:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-neutral-700">
                                <li>Standard Contractual Clauses (SCCs) approved by the European Commission</li>
                                <li>Adequacy decisions for countries with equivalent protection</li>
                                <li>Binding Corporate Rules for transfers within our corporate group</li>
                            </ul>
                        </div>

                        {/* Supervisory Authority */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">Supervisory Authority</h2>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                If you're not satisfied with our response to your data protection concerns, you have the right to lodge a complaint with your local supervisory authority:
                            </p>
                            <div className="bg-neutral-50 p-6 rounded-lg">
                                <p className="text-neutral-700 mb-2">
                                    <strong>For EU/EEA residents:</strong>
                                </p>
                                <p className="text-sm text-neutral-700">
                                    Find your local data protection authority: <a href="https://edpb.europa.eu/about-edpb/board/members_en" className="text-brand-600 hover:underline" target="_blank" rel="noopener noreferrer">EDPB Member List</a>
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Related Links */}
            <section className="py-16 bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <h3 className="text-2xl font-bold font-heading text-neutral-900 mb-8 text-center">More Information</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <Link href="/privacy" className="card card-hover">
                                <FileText className="h-8 w-8 text-brand-600 mb-3" />
                                <h4 className="font-semibold text-neutral-900 mb-2">Privacy Policy</h4>
                                <p className="text-sm text-neutral-600">Read our complete privacy policy</p>
                            </Link>
                            <Link href="/cookies" className="card card-hover">
                                <FileText className="h-8 w-8 text-brand-600 mb-3" />
                                <h4 className="font-semibold text-neutral-900 mb-2">Cookie Policy</h4>
                                <p className="text-sm text-neutral-600">How we use cookies and tracking</p>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
