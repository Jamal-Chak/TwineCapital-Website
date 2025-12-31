'use client'

import { useState } from 'react'
import { Plus, Minus, Search, MessageCircle } from 'lucide-react'
import Link from 'next/link'

const faqs = [
    {
        category: 'General',
        questions: [
            {
                q: 'What is TwineCapital?',
                a: 'TwineCapital is an AI-powered accounting platform designed specifically for African businesses. We automate invoicing, expense tracking, and financial reporting to help you save time and stay compliant.'
            },
            {
                q: 'Is TwineCapital suitable for my business?',
                a: 'We serve a wide range of businesses, from freelancers and startups to growing SMEs. If you need to manage invoices, expenses, and cash flow, TwineCapital is for you.'
            }
        ]
    },
    {
        category: 'Pricing & Billing',
        questions: [
            {
                q: 'Do you offer a free trial?',
                a: 'Yes! We offer a 14-day free trial on all plans. No credit card required to start.'
            },
            {
                q: 'Can I cancel anytime?',
                a: 'Absolutely. There are no long-term contracts or cancellation fees. You can cancel your subscription at any time from your dashboard.'
            },
            {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit/debit cards (Visa, Mastercard) and EFT payments via secure gateways.'
            }
        ]
    },
    {
        category: 'Features & Security',
        questions: [
            {
                q: 'Is my data secure?',
                a: 'Yes, we use bank-grade 256-bit AES encryption and are fully POPIA compliant. Your data is backed up automatically and protected by strict access controls.'
            },
            {
                q: 'Does TwineCapital integrate with my bank?',
                a: 'We integrate with major South African banks including Standard Bank, FNB, Nedbank, and Capitec for automatic transaction feeds.'
            },
            {
                q: 'Can I invite my accountant?',
                a: 'Yes, you can invite your accountant or team members to your account at no extra cost on the Professional and Enterprise plans.'
            }
        ]
    }
]

export default function FAQContent() {
    const [openIndex, setOpenIndex] = useState<string | null>(null)

    const toggleFAQ = (id: string) => {
        setOpenIndex(openIndex === id ? null : id)
    }

    return (
        <div className="flex-1">
            {/* Hero Section */}
            <section className="py-20 bg-neutral-900 text-white text-center">
                <div className="container-custom">
                    <h1 className="text-4xl sm:text-5xl font-bold font-heading mb-6">
                        Frequently Asked Questions
                    </h1>
                    <p className="text-xl text-neutral-400 max-w-2xl mx-auto mb-8">
                        Have questions? We're here to help. Find answers to the most common questions about TwineCapital.
                    </p>

                    {/* Search (Visual only for now) */}
                    <div className="max-w-xl mx-auto relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-500" />
                        <input
                            type="text"
                            placeholder="Search for answers..."
                            className="w-full pl-12 pr-4 py-4 rounded-xl bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-500 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                        />
                    </div>
                </div>
            </section>

            {/* FAQ Accordion */}
            <section className="py-20 bg-white">
                <div className="container-custom max-w-3xl">
                    <div className="space-y-12">
                        {faqs.map((category, catIndex) => (
                            <div key={catIndex}>
                                <h2 className="text-2xl font-bold text-neutral-900 mb-6">{category.category}</h2>
                                <div className="space-y-4">
                                    {category.questions.map((item, qIndex) => {
                                        const id = `${catIndex}-${qIndex}`
                                        const isOpen = openIndex === id
                                        return (
                                            <div key={qIndex} className="border border-neutral-200 rounded-xl overflow-hidden">
                                                <button
                                                    onClick={() => toggleFAQ(id)}
                                                    className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-neutral-50 transition-colors"
                                                >
                                                    <span className="font-semibold text-neutral-900 pr-8">{item.q}</span>
                                                    {isOpen ? (
                                                        <Minus className="h-5 w-5 text-brand-500 flex-shrink-0" />
                                                    ) : (
                                                        <Plus className="h-5 w-5 text-neutral-400 flex-shrink-0" />
                                                    )}
                                                </button>
                                                <div
                                                    className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                                        }`}
                                                >
                                                    <div className="p-6 pt-0 text-neutral-600 leading-relaxed border-t border-neutral-100 bg-neutral-50/50">
                                                        {item.a}
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Still Need Help? */}
            <section className="py-20 bg-neutral-50 border-t border-neutral-200">
                <div className="container-custom text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-sm mb-6 text-brand-600">
                        <MessageCircle className="h-8 w-8" />
                    </div>
                    <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">Still have questions?</h2>
                    <p className="text-neutral-600 mb-8 max-w-xl mx-auto">
                        Can't find the answer you're looking for? Our friendly team is here to chat.
                    </p>
                    <Link href="/contact" className="btn-primary px-8 py-3">
                        Contact Support
                    </Link>
                </div>
            </section>
        </div>
    )
}
