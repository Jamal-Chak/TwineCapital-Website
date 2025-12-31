import type { Metadata } from 'next'
import WaitlistForm from '@/components/forms/waitlist-form'
import { Check } from 'lucide-react'

export const metadata: Metadata = {
    title: 'Join the Waitlist - TwineCapital',
    description: 'Get early access to TwineCapital. The AI-powered accounting platform for African businesses.',
}

export default function WaitlistPage() {
    return (
        <>
            <main className="flex-grow pt-24 pb-16">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-flex items-center gap-2 bg-brand-50 px-3 py-1 rounded-full text-sm font-medium text-brand-700 border border-brand-200 mb-6">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
                                    </span>
                                    Coming Soon
                                </div>
                                <h1 className="text-4xl sm:text-5xl font-bold font-heading text-neutral-900 mb-6">
                                    Be the first to experience <span className="text-gradient-primary">smart accounting</span>
                                </h1>
                                <p className="text-xl text-neutral-600 mb-8">
                                    Join thousands of businesses waiting to transform their finances with AI. Get early access and exclusive launch pricing.
                                </p>

                                <div className="bg-white p-6 rounded-2xl shadow-lg border border-neutral-100 mb-8">
                                    <WaitlistForm />
                                </div>

                                <div className="flex items-center gap-4 text-sm text-neutral-500">
                                    <div className="flex -space-x-2">
                                        {[1, 2, 3, 4].map((i) => (
                                            <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-neutral-200" />
                                        ))}
                                    </div>
                                    <p>Join 2,000+ others on the waitlist</p>
                                </div>
                            </div>

                            <div className="relative hidden lg:block">
                                <div className="absolute inset-0 bg-gradient-to-br from-brand-100 to-accent-100 rounded-3xl transform rotate-3 opacity-50" />
                                <div className="relative bg-white p-8 rounded-3xl shadow-xl border border-neutral-100">
                                    <h3 className="text-lg font-semibold text-neutral-900 mb-4">Why join early?</h3>
                                    <ul className="space-y-4">
                                        {[
                                            'Priority access to beta features',
                                            'Exclusive "Founding Member" badge',
                                            '50% off your first 3 months',
                                            'Direct access to product team',
                                            'Influence the roadmap'
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-center gap-3">
                                                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                                                    <Check className="w-4 h-4 text-green-600" />
                                                </div>
                                                <span className="text-neutral-700">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}
