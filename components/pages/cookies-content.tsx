'use client'

import Link from 'next/link'
import { Cookie, Settings, Shield } from 'lucide-react'

export default function CookiesContent() {
    return (
        <div className="flex-1">
            {/* Hero Section */}
            <section className="py-20 lg:py-32 bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-600 border border-brand-100 mb-6">
                            <Cookie className="h-4 w-4" />
                            Cookie Information
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-neutral-900 mb-6">
                            Cookie Policy
                        </h1>
                        <p className="text-xl text-neutral-600 leading-relaxed mb-4">
                            Last Updated: December 2, 2024
                        </p>
                        <p className="text-lg text-neutral-600 leading-relaxed">
                            This Cookie Policy explains how TwineCapital uses cookies and similar technologies.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-16 bg-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto prose prose-lg">

                        {/* What Are Cookies */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">1. What Are Cookies?</h2>
                            <p className="text-neutral-700 leading-relaxed">
                                Cookies are small text files stored on your device when you visit a website. They help websites remember your preferences, improve functionality, and provide analytics about how the site is used.
                            </p>
                        </div>

                        {/* Types of Cookies */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">2. Types of Cookies We Use</h2>

                            <div className="space-y-6">
                                <div className="bg-brand-50 p-6 rounded-lg border border-brand-100">
                                    <h3 className="text-xl font-semibold text-brand-900 mb-3">Essential Cookies</h3>
                                    <p className="text-neutral-700 mb-3">These cookies are necessary for the website to function properly.</p>
                                    <ul className="list-disc pl-6 space-y-1 text-neutral-700 text-sm">
                                        <li>Authentication and security</li>
                                        <li>Session management</li>
                                        <li>Load balancing</li>
                                    </ul>
                                    <p className="text-sm text-neutral-600 mt-3 font-medium">Duration: Session or up to 30 days</p>
                                </div>

                                <div className="bg-secondary-50 p-6 rounded-lg border border-secondary-100">
                                    <h3 className="text-xl font-semibold text-secondary-900 mb-3">Functional Cookies</h3>
                                    <p className="text-neutral-700 mb-3">These cookies enhance functionality and personalization.</p>
                                    <ul className="list-disc pl-6 space-y-1 text-neutral-700 text-sm">
                                        <li>Language preferences</li>
                                        <li>UI customization</li>
                                        <li>Feature usage tracking</li>
                                    </ul>
                                    <p className="text-sm text-neutral-600 mt-3 font-medium">Duration: Up to 1 year</p>
                                </div>

                                <div className="bg-accent-50 p-6 rounded-lg border border-accent-100">
                                    <h3 className="text-xl font-semibold text-accent-900 mb-3">Analytics Cookies</h3>
                                    <p className="text-neutral-700 mb-3">These cookies help us understand how visitors use our website.</p>
                                    <ul className="list-disc pl-6 space-y-1 text-neutral-700 text-sm">
                                        <li>Google Analytics</li>
                                        <li>Page views and navigation patterns</li>
                                        <li>Performance monitoring</li>
                                    </ul>
                                    <p className="text-sm text-neutral-600 mt-3 font-medium">Duration: Up to 2 years</p>
                                </div>

                                <div className="bg-neutral-100 p-6 rounded-lg border border-neutral-200">
                                    <h3 className="text-xl font-semibold text-neutral-900 mb-3">Marketing Cookies</h3>
                                    <p className="text-neutral-700 mb-3">These cookies track your online activity to help deliver relevant ads.</p>
                                    <ul className="list-disc pl-6 space-y-1 text-neutral-700 text-sm">
                                        <li>Ad targeting and retargeting</li>
                                        <li>Campaign effectiveness measurement</li>
                                        <li>Third-party advertising platforms</li>
                                    </ul>
                                    <p className="text-sm text-neutral-600 mt-3 font-medium">Duration: Up to 1 year</p>
                                </div>
                            </div>
                        </div>

                        {/* Specific Cookies */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">3. Specific Cookies We Use</h2>

                            <div className="overflow-x-auto">
                                <table className="min-w-full border border-neutral-200 rounded-lg">
                                    <thead className="bg-neutral-50">
                                        <tr>
                                            <th className="px-4 py-3 text-left text-sm font-semibold text-neutral-900 border-b">Cookie Name</th>
                                            <th className="px-4 py-3 text-left text-sm font-semibold text-neutral-900 border-b">Purpose</th>
                                            <th className="px-4 py-3 text-left text-sm font-semibold text-neutral-900 border-b">Duration</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-neutral-200">
                                        <tr>
                                            <td className="px-4 py-3 text-sm text-neutral-700">_tc_session</td>
                                            <td className="px-4 py-3 text-sm text-neutral-700">User session management</td>
                                            <td className="px-4 py-3 text-sm text-neutral-700">Session</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 text-sm text-neutral-700">_tc_auth</td>
                                            <td className="px-4 py-3 text-sm text-neutral-700">Authentication token</td>
                                            <td className="px-4 py-3 text-sm text-neutral-700">30 days</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 text-sm text-neutral-700">_ga</td>
                                            <td className="px-4 py-3 text-sm text-neutral-700">Google Analytics</td>
                                            <td className="px-4 py-3 text-sm text-neutral-700">2 years</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 text-sm text-neutral-700">_tc_preferences</td>
                                            <td className="px-4 py-3 text-sm text-neutral-700">User preferences</td>
                                            <td className="px-4 py-3 text-sm text-neutral-700">1 year</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Managing Cookies */}
                        <div className="mb-12">
                            <div className="flex items-start gap-3 mb-4">
                                <Settings className="h-6 w-6 text-brand-600 flex-shrink-0 mt-1" />
                                <h2 className="text-3xl font-bold font-heading text-neutral-900">4. Managing Your Cookie Preferences</h2>
                            </div>

                            <p className="text-neutral-700 leading-relaxed mb-4">
                                You have several options to manage cookies:
                            </p>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">Browser Settings</h3>
                            <p className="text-neutral-700 leading-relaxed mb-3">
                                Most browsers allow you to control cookies through their settings. You can:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-neutral-700 mb-4">
                                <li>Block all cookies</li>
                                <li>Accept only first-party cookies</li>
                                <li>Delete cookies after each session</li>
                                <li>Manage individual cookie exceptions</li>
                            </ul>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">Browser-Specific Instructions</h3>
                            <ul className="list-disc pl-6 space-y-2 text-neutral-700">
                                <li><strong>Chrome:</strong> Settings → Privacy and security → Cookies and other site data</li>
                                <li><strong>Firefox:</strong> Options → Privacy & Security → Cookies and Site Data</li>
                                <li><strong>Safari:</strong> Preferences → Privacy → Cookies and website data</li>
                                <li><strong>Edge:</strong> Settings → Cookies and site permissions</li>
                            </ul>

                            <div className="bg-accent-50 border-l-4 border-accent-500 p-4 mt-6 rounded-r-lg">
                                <p className="text-accent-900 text-sm">
                                    <strong>Note:</strong> Blocking essential cookies may prevent certain features of our platform from working properly.
                                </p>
                            </div>
                        </div>

                        {/* Third-Party Cookies */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">5. Third-Party Cookies</h2>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                We use services from third-party providers that may set their own cookies:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-neutral-700">
                                <li><strong>Google Analytics:</strong> Website usage analytics</li>
                                <li><strong>Payment Processors:</strong> Secure payment processing</li>
                                <li><strong>Support Tools:</strong> Customer support chat services</li>
                            </ul>
                            <p className="text-neutral-700 leading-relaxed mt-4">
                                These third parties have their own privacy policies. We recommend reviewing them to understand their data practices.
                            </p>
                        </div>

                        {/* Updates */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">6. Changes to This Policy</h2>
                            <p className="text-neutral-700 leading-relaxed">
                                We may update this Cookie Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last Updated" date.
                            </p>
                        </div>

                        {/* Contact */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">7. Contact Us</h2>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                If you have questions about our use of cookies, please contact us:
                            </p>
                            <p className="text-neutral-700">
                                Email: <a href="mailto:privacy@twinecapital.com" className="text-brand-600 hover:underline">privacy@twinecapital.com</a>
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Related Links */}
            <section className="py-16 bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <h3 className="text-2xl font-bold font-heading text-neutral-900 mb-8 text-center">Related Policies</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <Link href="/privacy" className="card card-hover">
                                <Shield className="h-8 w-8 text-brand-600 mb-3" />
                                <h4 className="font-semibold text-neutral-900 mb-2">Privacy Policy</h4>
                                <p className="text-sm text-neutral-600">Our complete privacy policy</p>
                            </Link>
                            <Link href="/gdpr" className="card card-hover">
                                <Shield className="h-8 w-8 text-brand-600 mb-3" />
                                <h4 className="font-semibold text-neutral-900 mb-2">GDPR Compliance</h4>
                                <p className="text-sm text-neutral-600">Data protection information</p>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
