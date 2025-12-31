'use client'

import Link from 'next/link'
import { Shield, Lock, Eye, FileText, Globe, Mail } from 'lucide-react'

export default function PrivacyContent() {
    return (
        <div className="flex-1">
            {/* Hero Section */}
            <section className="py-20 lg:py-32 bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-600 border border-brand-100 mb-6">
                            <Shield className="h-4 w-4" />
                            GDPR & POPIA Compliant
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-neutral-900 mb-6">
                            Privacy Policy
                        </h1>
                        <p className="text-xl text-neutral-600 leading-relaxed mb-4">
                            Last Updated: December 2, 2024
                        </p>
                        <p className="text-lg text-neutral-600 leading-relaxed">
                            At TwineCapital, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our accounting software platform.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-16 bg-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto prose prose-lg">

                        {/* Introduction */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">1. Introduction</h2>
                            <p className="text-neutral-700 leading-relaxed">
                                TwineCapital (Pty) Ltd ("we," "us," or "our") is committed to protecting your privacy and ensuring the security of your personal data. This Privacy Policy applies to all users of our platform and describes our practices concerning the collection, use, and disclosure of your information in compliance with:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-neutral-700">
                                <li>The European Union's General Data Protection Regulation (GDPR)</li>
                                <li>South Africa's Protection of Personal Information Act (POPIA)</li>
                                <li>Other applicable data protection laws</li>
                            </ul>
                        </div>

                        {/* Information We Collect */}
                        <div className="mb-12">
                            <div className="flex items-start gap-3 mb-4">
                                <Eye className="h-6 w-6 text-brand-600 flex-shrink-0 mt-1" />
                                <h2 className="text-3xl font-bold font-heading text-neutral-900">2. Information We Collect</h2>
                            </div>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">2.1 Information You Provide</h3>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                We collect information that you voluntarily provide when using our services:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-neutral-700 mb-6">
                                <li><strong>Account Information:</strong> Name, email address, phone number, company name, job title</li>
                                <li><strong>Billing Information:</strong> Billing address, payment method details (processed securely through third-party payment processors)</li>
                                <li><strong>Business Data:</strong> Financial records, invoices, expenses, client information, transaction data</li>
                                <li><strong>Communications:</strong> Messages you send to our support team, feedback, survey responses</li>
                            </ul>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">2.2 Automatically Collected Information</h3>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                When you access our platform, we automatically collect:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-neutral-700 mb-6">
                                <li><strong>Usage Data:</strong> Pages visited, features used, time spent, click patterns</li>
                                <li><strong>Device Information:</strong> IP address, browser type, operating system, device identifiers</li>
                                <li><strong>Cookies and Tracking:</strong> See our <Link href="/cookies" className="text-brand-600 hover:underline">Cookie Policy</Link> for details</li>
                                <li><strong>Log Data:</strong> Server logs, error reports, API requests</li>
                            </ul>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">2.3 Third-Party Data</h3>
                            <p className="text-neutral-700 leading-relaxed">
                                We receive data from integrated third-party services (e.g., bank connections, accounting software integrations) with your explicit authorization.
                            </p>
                        </div>

                        {/* How We Use Your Information */}
                        <div className="mb-12">
                            <div className="flex items-start gap-3 mb-4">
                                <FileText className="h-6 w-6 text-brand-600 flex-shrink-0 mt-1" />
                                <h2 className="text-3xl font-bold font-heading text-neutral-900">3. How We Use Your Information</h2>
                            </div>

                            <p className="text-neutral-700 leading-relaxed mb-4">
                                We process your personal data for the following purposes, with legal bases under GDPR and POPIA:
                            </p>

                            <div className="space-y-6">
                                <div className="bg-neutral-50 p-6 rounded-lg">
                                    <h4 className="font-semibold text-neutral-900 mb-2">Service Delivery (Legal Basis: Contract Performance)</h4>
                                    <ul className="list-disc pl-6 space-y-1 text-neutral-700">
                                        <li>Provide and maintain our accounting platform</li>
                                        <li>Process transactions and manage your account</li>
                                        <li>Generate financial reports and analytics</li>
                                        <li>Facilitate integrations with third-party services</li>
                                    </ul>
                                </div>

                                <div className="bg-neutral-50 p-6 rounded-lg">
                                    <h4 className="font-semibold text-neutral-900 mb-2">Communication (Legal Basis: Legitimate Interest / Consent)</h4>
                                    <ul className="list-disc pl-6 space-y-1 text-neutral-700">
                                        <li>Send service updates, security alerts, and technical notices</li>
                                        <li>Respond to your inquiries and provide customer support</li>
                                        <li>Send marketing communications (with your consent)</li>
                                    </ul>
                                </div>

                                <div className="bg-neutral-50 p-6 rounded-lg">
                                    <h4 className="font-semibold text-neutral-900 mb-2">Improvement & Analytics (Legal Basis: Legitimate Interest)</h4>
                                    <ul className="list-disc pl-6 space-y-1 text-neutral-700">
                                        <li>Analyze usage patterns to improve our services</li>
                                        <li>Develop new features and functionality</li>
                                        <li>Conduct research and analytics</li>
                                    </ul>
                                </div>

                                <div className="bg-neutral-50 p-6 rounded-lg">
                                    <h4 className="font-semibold text-neutral-900 mb-2">Compliance & Security (Legal Basis: Legal Obligation / Legitimate Interest)</h4>
                                    <ul className="list-disc pl-6 space-y-1 text-neutral-700">
                                        <li>Comply with legal obligations (tax, financial regulations)</li>
                                        <li>Detect and prevent fraud, abuse, and security incidents</li>
                                        <li>Enforce our Terms of Service</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Data Sharing */}
                        <div className="mb-12">
                            <div className="flex items-center gap-3 mb-4">
                                <Globe className="h-6 w-6 text-brand-600 flex-shrink-0" />
                                <h2 className="text-3xl font-bold font-heading text-neutral-900">4. How We Share Your Information</h2>
                            </div>

                            <p className="text-neutral-700 leading-relaxed mb-4">
                                We do not sell your personal data. We may share your information with:
                            </p>

                            <ul className="list-disc pl-6 space-y-3 text-neutral-700 mb-6">
                                <li>
                                    <strong>Service Providers:</strong> Third-party vendors who perform services on our behalf (cloud hosting, payment processing, email delivery, analytics)
                                </li>
                                <li>
                                    <strong>Business Integrations:</strong> Third-party services you choose to connect (banks, accounting software, payment processors)
                                </li>
                                <li>
                                    <strong>Legal Requirements:</strong> When required by law, court order, or government authority
                                </li>
                                <li>
                                    <strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of business assets
                                </li>
                                <li>
                                    <strong>With Your Consent:</strong> Any other parties with your explicit consent
                                </li>
                            </ul>

                            <p className="text-neutral-700 leading-relaxed">
                                All third-party service providers are contractually bound to protect your data and use it only for the specified purposes.
                            </p>
                        </div>

                        {/* International Transfers */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">5. International Data Transfers</h2>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                Your data may be transferred to and processed in countries outside South Africa and the European Economic Area (EEA). When we transfer data internationally, we ensure appropriate safeguards are in place:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-neutral-700">
                                <li>Standard Contractual Clauses (SCCs) approved by the European Commission</li>
                                <li>Adequacy decisions confirming the destination country has adequate data protection</li>
                                <li>Binding Corporate Rules for intra-group transfers</li>
                            </ul>
                        </div>

                        {/* Data Security */}
                        <div className="mb-12">
                            <div className="flex items-start gap-3 mb-4">
                                <Lock className="h-6 w-6 text-brand-600 flex-shrink-0 mt-1" />
                                <h2 className="text-3xl font-bold font-heading text-neutral-900">6. Data Security</h2>
                            </div>

                            <p className="text-neutral-700 leading-relaxed mb-4">
                                We implement industry-standard security measures to protect your data:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-neutral-700">
                                <li>Encryption of data in transit (TLS/SSL) and at rest (AES-256)</li>
                                <li>Regular security audits and penetration testing</li>
                                <li>Access controls and authentication (two-factor authentication available)</li>
                                <li>Employee training on data protection and security</li>
                                <li>Incident response procedures and breach notification protocols</li>
                                <li>Regular backups and disaster recovery planning</li>
                            </ul>
                        </div>

                        {/* Data Retention */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">7. Data Retention</h2>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                We retain your personal data only for as long as necessary to fulfill the purposes outlined in this policy:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-neutral-700">
                                <li><strong>Active Accounts:</strong> During the term of your subscription and for legitimate business purposes</li>
                                <li><strong>Closed Accounts:</strong> Financial records retained for 7 years to comply with South African tax law</li>
                                <li><strong>Marketing Data:</strong> Until you unsubscribe or request deletion</li>
                                <li><strong>Legal Holds:</strong> Longer retention when required for legal proceedings</li>
                            </ul>
                        </div>

                        {/* Your Rights */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">8. Your Privacy Rights</h2>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                Under GDPR and POPIA, you have the following rights regarding your personal data:
                            </p>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="bg-brand-50 p-4 rounded-lg border border-brand-100">
                                    <h4 className="font-semibold text-brand-900 mb-2">Right to Access</h4>
                                    <p className="text-sm text-neutral-700">Request a copy of your personal data we hold</p>
                                </div>
                                <div className="bg-brand-50 p-4 rounded-lg border border-brand-100">
                                    <h4 className="font-semibold text-brand-900 mb-2">Right to Rectification</h4>
                                    <p className="text-sm text-neutral-700">Correct inaccurate or incomplete data</p>
                                </div>
                                <div className="bg-brand-50 p-4 rounded-lg border border-brand-100">
                                    <h4 className="font-semibold text-brand-900 mb-2">Right to Erasure</h4>
                                    <p className="text-sm text-neutral-700">Request deletion of your data ("right to be forgotten")</p>
                                </div>
                                <div className="bg-brand-50 p-4 rounded-lg border border-brand-100">
                                    <h4 className="font-semibold text-brand-900 mb-2">Right to Restriction</h4>
                                    <p className="text-sm text-neutral-700">Limit how we process your data</p>
                                </div>
                                <div className="bg-brand-50 p-4 rounded-lg border border-brand-100">
                                    <h4 className="font-semibold text-brand-900 mb-2">Right to Data Portability</h4>
                                    <p className="text-sm text-neutral-700">Receive your data in a structured, machine-readable format</p>
                                </div>
                                <div className="bg-brand-50 p-4 rounded-lg border border-brand-100">
                                    <h4 className="font-semibold text-brand-900 mb-2">Right to Object</h4>
                                    <p className="text-sm text-neutral-700">Object to processing based on legitimate interests</p>
                                </div>
                                <div className="bg-brand-50 p-4 rounded-lg border border-brand-100">
                                    <h4 className="font-semibold text-brand-900 mb-2">Right to Withdraw Consent</h4>
                                    <p className="text-sm text-neutral-700">Withdraw consent at any time for consent-based processing</p>
                                </div>
                                <div className="bg-brand-50 p-4 rounded-lg border border-brand-100">
                                    <h4 className="font-semibold text-brand-900 mb-2">Right to Lodge a Complaint</h4>
                                    <p className="text-sm text-neutral-700">File a complaint with a supervisory authority</p>
                                </div>
                            </div>

                            <div className="mt-6 bg-neutral-50 p-6 rounded-lg">
                                <h4 className="font-semibold text-neutral-900 mb-3">How to Exercise Your Rights</h4>
                                <p className="text-neutral-700 mb-3">
                                    To exercise any of these rights, please contact us at <a href="mailto:privacy@twinecapital.com" className="text-brand-600 hover:underline">privacy@twinecapital.com</a>
                                </p>
                                <p className="text-neutral-700">
                                    We will respond to your request within 30 days. For security purposes, we may need to verify your identity before processing your request.
                                </p>
                            </div>
                        </div>

                        {/* Cookies */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">9. Cookies and Tracking Technologies</h2>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                We use cookies and similar tracking technologies to enhance your experience. For detailed information about how we use cookies, please see our <Link href="/cookies" className="text-brand-600 hover:underline">Cookie Policy</Link>.
                            </p>
                        </div>

                        {/* Children's Privacy */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">10. Children's Privacy</h2>
                            <p className="text-neutral-700 leading-relaxed">
                                Our services are not directed to individuals under the age of 18. We do not knowingly collect personal data from children. If you become aware that a child has provided us with personal data, please contact us immediately.
                            </p>
                        </div>

                        {/* Changes to Policy */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">11. Changes to This Privacy Policy</h2>
                            <p className="text-neutral-700 leading-relaxed">
                                We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. Continued use of our services after changes constitutes acceptance of the updated policy.
                            </p>
                        </div>

                        {/* Contact Information */}
                        <div className="mb-12">
                            <div className="flex items-start gap-3 mb-4">
                                <Mail className="h-6 w-6 text-brand-600 flex-shrink-0 mt-1" />
                                <h2 className="text-3xl font-bold font-heading text-neutral-900">12. Contact Us</h2>
                            </div>

                            <div className="bg-neutral-50 p-6 rounded-lg">
                                <p className="text-neutral-700 leading-relaxed mb-4">
                                    If you have questions or concerns about this Privacy Policy or our data practices, please contact us:
                                </p>
                                <div className="space-y-2 text-neutral-700">
                                    <p><strong>Email:</strong> <a href="mailto:privacy@twinecapital.com" className="text-brand-600 hover:underline">privacy@twinecapital.com</a></p>
                                    <p><strong>Data Protection Officer:</strong> <a href="mailto:dpo@twinecapital.com" className="text-brand-600 hover:underline">dpo@twinecapital.com</a></p>
                                    <p><strong>Address:</strong> TwineCapital (Pty) Ltd, Cape Town, South Africa</p>
                                    <p><strong>Phone:</strong> +27 (0) 21 XXX XXXX</p>
                                </div>

                                <div className="mt-6 pt-6 border-t border-neutral-200">
                                    <h4 className="font-semibold text-neutral-900 mb-2">Supervisory Authorities:</h4>
                                    <p className="text-sm text-neutral-700 mb-2">
                                        <strong>South Africa:</strong> Information Regulator (POPIA)<br />
                                        Website: <a href="https://www.justice.gov.za/inforeg/" className="text-brand-600 hover:underline" target="_blank" rel="noopener noreferrer">www.justice.gov.za/inforeg</a>
                                    </p>
                                    <p className="text-sm text-neutral-700">
                                        <strong>EU/EEA:</strong> Your local data protection authority<br />
                                        Find yours: <a href="https://edpb.europa.eu/about-edpb/board/members_en" className="text-brand-600 hover:underline" target="_blank" rel="noopener noreferrer">EDPB Member List</a>
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Related Links Section */}
            <section className="py-16 bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <h3 className="text-2xl font-bold font-heading text-neutral-900 mb-8 text-center">Related Policies</h3>
                        <div className="grid md:grid-cols-3 gap-6">
                            <Link href="/terms" className="card card-hover text-center">
                                <FileText className="h-8 w-8 text-brand-600 mx-auto mb-3" />
                                <h4 className="font-semibold text-neutral-900 mb-2">Terms of Service</h4>
                                <p className="text-sm text-neutral-600">Our service terms and conditions</p>
                            </Link>
                            <Link href="/cookies" className="card card-hover text-center">
                                <Eye className="h-8 w-8 text-brand-600 mx-auto mb-3" />
                                <h4 className="font-semibold text-neutral-900 mb-2">Cookie Policy</h4>
                                <p className="text-sm text-neutral-600">How we use cookies and tracking</p>
                            </Link>
                            <Link href="/gdpr" className="card card-hover text-center">
                                <Shield className="h-8 w-8 text-brand-600 mx-auto mb-3" />
                                <h4 className="font-semibold text-neutral-900 mb-2">GDPR Compliance</h4>
                                <p className="text-sm text-neutral-600">Our GDPR compliance information</p>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
