'use client'

import Link from 'next/link'
import { FileText, AlertTriangle, Scale, CreditCard } from 'lucide-react'

export default function TermsContent() {
    return (
        <div className="flex-1">
            {/* Hero Section */}
            <section className="py-20 lg:py-32 bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-600 border border-brand-100 mb-6">
                            <Scale className="h-4 w-4" />
                            Legal Agreement
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-neutral-900 mb-6">
                            Terms of Service
                        </h1>
                        <p className="text-xl text-neutral-600 leading-relaxed mb-4">
                            Last Updated: December 2, 2024
                        </p>
                        <p className="text-lg text-neutral-600 leading-relaxed">
                            Please read these Terms of Service carefully before using TwineCapital's platform.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-16 bg-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto prose prose-lg">

                        {/* Agreement Notice */}
                        <div className="bg-accent-50 border-l-4 border-accent-500 p-6 mb-12 rounded-r-lg">
                            <div className="flex items-start gap-3">
                                <AlertTriangle className="h-6 w-6 text-accent-600 flex-shrink-0 mt-1" />
                                <div>
                                    <h3 className="text-lg font-semibold text-accent-900 mb-2">Important Notice</h3>
                                    <p className="text-accent-800 text-sm leading-relaxed">
                                        By accessing and using TwineCapital's services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* 1. Definitions */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">1. Definitions</h2>
                            <ul className="list-disc pl-6 space-y-2 text-neutral-700">
                                <li><strong>"Service"</strong> refers to the TwineCapital accounting platform, including all software, applications, and related services</li>
                                <li><strong>"User," "You," "Your"</strong> refers to the individual or entity using our Service</li>
                                <li><strong>"Account"</strong> refers to your registered user account on our platform</li>
                                <li><strong>"Subscription"</strong> refers to your paid access to our Service</li>
                                <li><strong>"Content"</strong> refers to all data, information, and materials uploaded to or created within the Service</li>
                            </ul>
                        </div>

                        {/* 2. Account Registration */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">2. Account Registration and Eligibility</h2>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">2.1 Eligibility</h3>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                You must be at least 18 years old and capable of forming a binding contract to use our Service. By registering, you represent that you meet these requirements.
                            </p>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">2.2 Account Information</h3>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                You must provide accurate, complete, and current information during registration. You are responsible for:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-neutral-700 mb-4">
                                <li>Maintaining the confidentiality of your account credentials</li>
                                <li>All activities that occur under your account</li>
                                <li>Immediately notifying us of any unauthorized access or security breaches</li>
                            </ul>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">2.3 Business Accounts</h3>
                            <p className="text-neutral-700 leading-relaxed">
                                If registering on behalf of a business entity, you represent that you have authority to bind that entity to these Terms.
                            </p>
                        </div>

                        {/* 3. Services */}
                        <div className="mb-12">
                            <div className="flex items-start gap-3 mb-4">
                                <FileText className="h-6 w-6 text-brand-600 flex-shrink-0 mt-1" />
                                <h2 className="text-3xl font-bold font-heading text-neutral-900">3. Description of Services</h2>
                            </div>

                            <p className="text-neutral-700 leading-relaxed mb-4">
                                TwineCapital provides cloud-based accounting software with features including but not limited to:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-neutral-700 mb-4">
                                <li>Invoice creation and management</li>
                                <li>Expense tracking and categorization</li>
                                <li>Financial reporting and analytics</li>
                                <li>Bank integration and transaction sync</li>
                                <li>Tax compliance tools and SARS integration</li>
                                <li>Client and contact management</li>
                            </ul>

                            <p className="text-neutral-700 leading-relaxed">
                                We reserve the right to modify, suspend, or discontinue any aspect of the Service at any time with reasonable notice.
                            </p>
                        </div>

                        {/* 4. Subscription and Payment */}
                        <div className="mb-12">
                            <div className="flex items-start gap-3 mb-4">
                                <CreditCard className="h-6 w-6 text-brand-600 flex-shrink-0 mt-1" />
                                <h2 className="text-3xl font-bold font-heading text-neutral-900">4. Subscription and Payment Terms</h2>
                            </div>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">4.1 Free Trial</h3>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                We offer a 14-day free trial. No credit card is required for the trial period. At the end of the trial, you must subscribe to a paid plan to continue using the Service.
                            </p>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">4.2 Subscription Plans</h3>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                Subscription fees are billed in advance on a monthly or annual basis. All fees are in South African Rands (ZAR) unless otherwise stated. Current pricing is available on our <Link href="/pricing" className="text-brand-600 hover:underline">Pricing page</Link>.
                            </p>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">4.3 Payment Processing</h3>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                Payments are processed by secure third-party payment providers. By providing payment information, you authorize us to charge the applicable fees to your chosen payment method.
                            </p>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">4.4 Automatic Renewal</h3>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                Subscriptions automatically renew unless canceled before the renewal date. You will be charged at the then-current rate unless you cancel your subscription.
                            </p>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">4.5 Refund Policy</h3>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                We offer a 30-day money-back guarantee for new subscriptions. After 30 days, fees are non-refundable except as required by law or at our sole discretion.
                            </p>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">4.6 Price Changes</h3>
                            <p className="text-neutral-700 leading-relaxed">
                                We reserve the right to change our pricing with 30 days' notice. Price changes will not affect your current billing cycle.
                            </p>
                        </div>

                        {/* 5. User Responsibilities */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">5. User Responsibilities and Prohibited Conduct</h2>

                            <p className="text-neutral-700 leading-relaxed mb-4">You agree not to:</p>
                            <ul className="list-disc pl-6 space-y-2 text-neutral-700 mb-4">
                                <li>Violate any applicable laws or regulations</li>
                                <li>Infringe on intellectual property rights</li>
                                <li>Upload malicious code, viruses, or harmful software</li>
                                <li>Attempt to gain unauthorized access to our systems or other users' accounts</li>
                                <li>Use the Service to harass, abuse, or harm others</li>
                                <li>Engage in fraudulent activities or money laundering</li>
                                <li>Reverse engineer, decompile, or disassemble any part of the Service</li>
                                <li>Use automated systems to access the Service without authorization</li>
                                <li>Resell or redistribute the Service without our written permission</li>
                            </ul>
                        </div>

                        {/* 6. Data and Content */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">6. Your Data and Content</h2>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">6.1 Data Ownership</h3>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                You retain all rights to your data. By using the Service, you grant us a license to host, store, process, and display your data solely to provide the Service.
                            </p>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">6.2 Data Accuracy</h3>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                You are responsible for the accuracy and legality of all data you input into the Service. We are not responsible for errors in your financial records.
                            </p>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">6.3 Data Backups</h3>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                While we perform regular backups, you are responsible for maintaining your own backups of critical data.
                            </p>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">6.4 Data Export</h3>
                            <p className="text-neutral-700 leading-relaxed">
                                You can export your data at any time through our export features. Upon account termination, we will retain your data for 90 days before permanent deletion.
                            </p>
                        </div>

                        {/* 7. Intellectual Property */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">7. Intellectual Property Rights</h2>

                            <p className="text-neutral-700 leading-relaxed mb-4">
                                The Service, including all software, code, designs, text, graphics, and logos, is owned by TwineCapital and protected by copyright, trademark, and other intellectual property laws.
                            </p>
                            <p className="text-neutral-700 leading-relaxed">
                                We grant you a limited, non-exclusive, non-transferable license to access and use the Service for its intended purpose. This license does not include any right to modify, distribute, or create derivative works.
                            </p>
                        </div>

                        {/* 8. Privacy and Security */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">8. Privacy and Data Security</h2>

                            <p className="text-neutral-700 leading-relaxed mb-4">
                                Your use of the Service is also governed by our <Link href="/privacy" className="text-brand-600 hover:underline">Privacy Policy</Link>. We implement industry-standard security measures, but cannot guarantee absolute security.
                            </p>
                            <p className="text-neutral-700 leading-relaxed">
                                You acknowledge that internet transmissions are never completely private or secure and that any messages or information you send may be intercepted by others.
                            </p>
                        </div>

                        {/* 9. Service Availability */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">9. Service Availability and Maintenance</h2>

                            <p className="text-neutral-700 leading-relaxed mb-4">
                                We strive to maintain 99.9% uptime but do not guarantee uninterrupted access. The Service may be temporarily unavailable due to:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-neutral-700">
                                <li>Scheduled maintenance (with advance notice when possible)</li>
                                <li>Emergency maintenance or security updates</li>
                                <li>Factors beyond our control (internet outages, third-party failures)</li>
                            </ul>
                        </div>

                        {/* 10. Warranties and Disclaimers */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">10. Warranties and Disclaimers</h2>

                            <div className="bg-neutral-100 p-6 rounded-lg border border-neutral-200">
                                <p className="text-neutral-800 leading-relaxed mb-4 font-semibold uppercase text-sm">
                                    Important Legal Notice
                                </p>
                                <p className="text-neutral-700 leading-relaxed mb-4">
                                    THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
                                </p>
                                <p className="text-neutral-700 leading-relaxed">
                                    We do not warrant that the Service will be error-free, secure, or uninterrupted. You use the Service at your own risk.
                                </p>
                            </div>
                        </div>

                        {/* 11. Limitation of Liability */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">11. Limitation of Liability</h2>

                            <div className="bg-neutral-100 p-6 rounded-lg border border-neutral-200">
                                <p className="text-neutral-700 leading-relaxed mb-4">
                                    TO THE MAXIMUM EXTENT PERMITTED BY LAW, TWINECAPITAL SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS, DATA, USE, OR GOODWILL, ARISING FROM YOUR USE OF THE SERVICE.
                                </p>
                                <p className="text-neutral-700 leading-relaxed">
                                    OUR TOTAL LIABILITY FOR ANY CLAIMS ARISING FROM THESE TERMS OR THE SERVICE SHALL NOT EXCEED THE AMOUNT YOU PAID US IN THE 12 MONTHS PRECEDING THE CLAIM.
                                </p>
                            </div>
                        </div>

                        {/* 12. Indemnification */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">12. Indemnification</h2>

                            <p className="text-neutral-700 leading-relaxed">
                                You agree to indemnify and hold harmless TwineCapital, its affiliates, officers, directors, employees, and agents from any claims, damages, losses, liabilities, and expenses (including legal fees) arising from your use of the Service, violation of these Terms, or infringement of any third-party rights.
                            </p>
                        </div>

                        {/* 13. Termination */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">13. Termination</h2>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">13.1 Termination by You</h3>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                You may cancel your subscription at any time through your account settings. Cancellation takes effect at the end of your current billing period.
                            </p>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">13.2 Termination by Us</h3>
                            <p className="text-neutral-700 leading-relaxed mb-4">
                                We may suspend or terminate your account if you:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-neutral-700 mb-4">
                                <li>Violate these Terms of Service</li>
                                <li>Fail to pay subscription fees</li>
                                <li>Engage in fraudulent or illegal activities</li>
                                <li>Pose a security risk to the Service or other users</li>
                            </ul>

                            <h3 className="text-2xl font-semibold text-neutral-900 mt-6 mb-3">13.3 Effect of Termination</h3>
                            <p className="text-neutral-700 leading-relaxed">
                                Upon termination, your access to the Service will cease immediately. You will have 90 days to export your data before it is permanently deleted.
                            </p>
                        </div>

                        {/* 14. Governing Law */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">14. Governing Law and Dispute Resolution</h2>

                            <p className="text-neutral-700 leading-relaxed mb-4">
                                These Terms are governed by the laws of South Africa. Any disputes shall be resolved in the courts of Cape Town, South Africa.
                            </p>
                            <p className="text-neutral-700 leading-relaxed">
                                Before pursuing legal action, we encourage you to contact us at <a href="mailto:legal@twinecapital.com" className="text-brand-600 hover:underline">legal@twinecapital.com</a> to attempt to resolve the dispute informally.
                            </p>
                        </div>

                        {/* 15. Changes to Terms */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">15. Changes to These Terms</h2>

                            <p className="text-neutral-700 leading-relaxed">
                                We may update these Terms from time to time. We will notify you of material changes via email or platform notification at least 30 days before they take effect. Continued use of the Service after changes constitutes acceptance of the updated Terms.
                            </p>
                        </div>

                        {/* 16. Miscellaneous */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">16. Miscellaneous Provisions</h2>

                            <ul className="list-disc pl-6 space-y-3 text-neutral-700">
                                <li><strong>Entire Agreement:</strong> These Terms constitute the entire agreement between you and TwineCapital</li>
                                <li><strong>Severability:</strong> If any provision is found unenforceable, the remaining provisions remain in effect</li>
                                <li><strong>Waiver:</strong> Failure to enforce any right does not constitute a waiver of that right</li>
                                <li><strong>Assignment:</strong> You may not assign these Terms without our consent; we may assign them freely</li>
                                <li><strong>Force Majeure:</strong> We are not liable for delays or failures due to circumstances beyond our reasonable control</li>
                            </ul>
                        </div>

                        {/* Contact */}
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">17. Contact Information</h2>

                            <div className="bg-neutral-50 p-6 rounded-lg">
                                <p className="text-neutral-700 leading-relaxed mb-4">
                                    For questions about these Terms, please contact us:
                                </p>
                                <div className="space-y-2 text-neutral-700">
                                    <p><strong>Email:</strong> <a href="mailto:legal@twinecapital.com" className="text-brand-600 hover:underline">legal@twinecapital.com</a></p>
                                    <p><strong>Support:</strong> <a href="mailto:support@twinecapital.com" className="text-brand-600 hover:underline">support@twinecapital.com</a></p>
                                    <p><strong>Address:</strong> TwineCapital (Pty) Ltd, Cape Town, South Africa</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Related Links */}
            <section className="py-16 bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <h3 className="text-2xl font-bold font-heading text-neutral-900 mb-8 text-center">Related Documents</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <Link href="/privacy" className="card card-hover">
                                <h4 className="font-semibold text-neutral-900 mb-2 flex items-center gap-2">
                                    <FileText className="h-5 w-5 text-brand-600" />
                                    Privacy Policy
                                </h4>
                                <p className="text-sm text-neutral-600">How we handle your personal data</p>
                            </Link>
                            <Link href="/cookies" className="card card-hover">
                                <h4 className="font-semibold text-neutral-900 mb-2 flex items-center gap-2">
                                    <FileText className="h-5 w-5 text-brand-600" />
                                    Cookie Policy
                                </h4>
                                <p className="text-sm text-neutral-600">Our use of cookies and tracking</p>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
