'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, Star, ArrowRight, Zap } from 'lucide-react'
import PreOrderModal from '@/components/modals/pre-order-modal'

const plans = [
  {
    name: 'Starter',
    price: 'R 199',
    period: '/month',
    description: 'Perfect for freelancers and small businesses just getting started',
    features: [
      'Up to 50 invoices per month',
      'Basic expense tracking',
      'Client management (up to 25)',
      'Email support',
      'Basic reporting',
      'SA tax compliance',
      'Mobile app access'
    ],
    limitations: [
      'No bank integration',
      'Basic templates only'
    ],
    cta: 'Pre-order Now',
    popular: false,
    color: 'neutral'
  },
  {
    name: 'Professional',
    price: 'R 399',
    period: '/month',
    description: 'Ideal for growing businesses that need advanced features',
    features: [
      'Unlimited invoices',
      'Advanced expense tracking with AI',
      'Unlimited clients',
      'Bank integration (1 account)',
      'Real-time reporting & analytics',
      'Automated reminders',
      'Multi-currency support',
      'Priority support',
      'Advanced templates',
      'Invoice customization',
      'Recurring invoices'
    ],
    limitations: [],
    cta: 'Pre-order Now',
    popular: true,
    color: 'brand'
  },
  {
    name: 'Enterprise',
    price: 'R 799',
    period: '/month',
    description: 'For established businesses with complex accounting needs',
    features: [
      'Everything in Professional',
      'Multiple bank accounts (unlimited)',
      'Advanced AI categorization',
      'Team collaboration (up to 10 users)',
      'Custom integrations',
      'White-label options',
      'Dedicated account manager',
      'Phone support',
      'Custom reporting',
      'API access',
      'Data export tools',
      'Advanced security features'
    ],
    limitations: [],
    cta: 'Contact Sales',
    popular: false,
    color: 'accent'
  }
]

const features = [
  {
    category: 'Invoicing',
    items: [
      'Custom invoice templates',
      'Automated payment reminders',
      'Bulk invoice creation',
      'Recurring invoices',
      'Multi-currency support',
      'Invoice customization'
    ]
  },
  {
    category: 'Expense Management',
    items: [
      'AI-powered categorization',
      'Receipt scanning & OCR',
      'VAT tracking & compliance',
      'Expense approval workflows',
      'Tax-deductible insights',
      'Bulk expense import'
    ]
  },
  {
    category: 'Banking & Integration',
    items: [
      'South African bank integration',
      'Real-time transaction sync',
      'Duplicate detection',
      'Manual transaction entry',
      'Bank reconciliation tools',
      'Multi-account support'
    ]
  },
  {
    category: 'Reporting & Analytics',
    items: [
      'Real-time dashboards',
      'Cash flow forecasting',
      'Profit & loss statements',
      'Balance sheet reports',
      'Tax reports (SA compliant)',
      'Custom report builder'
    ]
  }
]

export default function PricingContent() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState({ name: '', price: '' })

  const openPreOrder = (planName: string, price: string) => {
    setSelectedPlan({ name: planName, price })
    setIsModalOpen(true)
  }

  return (
    <div className="flex-1">
      <PreOrderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        planName={selectedPlan.name}
        price={selectedPlan.price}
      />

      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-neutral-900 mb-6">
              Simple, transparent{' '}
              <span className="text-gradient-primary">pricing</span>
            </h1>
            <p className="text-xl text-neutral-600 leading-relaxed mb-8">
              Choose the perfect plan for your South African business.
              All plans include our core features with no hidden fees.
            </p>
            <div className="inline-flex items-center gap-2 bg-secondary-50 px-4 py-2 rounded-full text-sm font-medium text-secondary-700 border border-secondary-200">
              <Star className="h-4 w-4 fill-secondary-600" />
              <span>14-day free trial • No credit card required</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => {
              const colorClasses = {
                neutral: {
                  border: 'border-neutral-200',
                  bg: 'bg-white',
                  button: 'btn-secondary',
                  badge: 'bg-neutral-100 text-neutral-700',
                  price: 'text-neutral-900'
                },
                brand: {
                  border: 'border-brand-200',
                  bg: 'bg-brand-50',
                  button: 'btn-primary',
                  badge: 'bg-brand-100 text-brand-700',
                  price: 'text-brand-700'
                },
                accent: {
                  border: 'border-accent-200',
                  bg: 'bg-accent-50',
                  button: 'btn-accent',
                  badge: 'bg-accent-100 text-accent-700',
                  price: 'text-accent-700'
                }
              }

              return (
                <div key={index} className={`relative rounded-2xl p-8 ${colorClasses[plan.color as keyof typeof colorClasses].bg} border-2 ${colorClasses[plan.color as keyof typeof colorClasses].border} ${plan.popular ? 'scale-105 shadow-2xl' : 'shadow-lg'}`}>
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <div className="bg-gradient-to-r from-brand-500 to-brand-600 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                        <Zap className="h-4 w-4" />
                        Most Popular
                      </div>
                    </div>
                  )}

                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-neutral-900 mb-2">{plan.name}</h3>
                    <p className="text-neutral-600 mb-6">{plan.description}</p>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className={`text-5xl font-bold ${colorClasses[plan.color as keyof typeof colorClasses].price}`}>{plan.price}</span>
                      <span className="text-neutral-500">{plan.period}</span>
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-secondary-500 flex-shrink-0" />
                        <span className="text-neutral-700">{feature}</span>
                      </div>
                    ))}
                    {plan.limitations.map((limitation, limitationIndex) => (
                      <div key={limitationIndex} className="flex items-center gap-3 opacity-60">
                        <div className="h-5 w-5 rounded-full border-2 border-neutral-300 flex-shrink-0" />
                        <span className="text-neutral-500 line-through">{limitation}</span>
                      </div>
                    ))}
                  </div>

                  {plan.name === 'Enterprise' ? (
                    <Link
                      href="/contact"
                      className={`w-full ${colorClasses[plan.color as keyof typeof colorClasses].button} text-center group flex items-center justify-center gap-2`}
                    >
                      {plan.cta}
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  ) : (
                    <button
                      onClick={() => openPreOrder(plan.name, plan.price)}
                      className={`w-full ${colorClasses[plan.color as keyof typeof colorClasses].button} text-center group flex items-center justify-center gap-2`}
                    >
                      {plan.cta}
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-900 mb-6">
              Everything you need to{' '}
              <span className="text-gradient-secondary">manage your finances</span>
            </h2>
            <p className="text-lg text-neutral-600">
              Our features are designed specifically for South African businesses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((category, categoryIndex) => (
              <div key={categoryIndex} className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200">
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">{category.category}</h3>
                <ul className="space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-secondary-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-neutral-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-8">
            <div className="bg-neutral-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">Can I change my plan anytime?</h3>
              <p className="text-neutral-600">Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any billing differences.</p>
            </div>

            <div className="bg-neutral-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">What happens after my free trial?</h3>
              <p className="text-neutral-600">After your 14-day free trial, you can choose to subscribe to any plan. No charges will be made without your explicit consent.</p>
            </div>

            <div className="bg-neutral-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">Do you offer refunds?</h3>
              <p className="text-neutral-600">We offer a 30-day money-back guarantee. If you're not satisfied, contact us for a full refund within the first 30 days.</p>
            </div>

            <div className="bg-neutral-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">Is my data secure?</h3>
              <p className="text-neutral-600">Absolutely. We use bank-level encryption and are compliant with South African data protection regulations. Your data is backed up daily.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-brand-600 via-brand-700 to-brand-800 text-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-6">
              Ready to get started?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join hundreds of South African businesses already using TwineCapital.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/waitlist"
                className="btn-accent text-lg px-8 py-4 group"
              >
                Join Waitlist
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="bg-white/10 hover:bg-white/20 text-white font-medium py-4 px-8 rounded-lg transition-all duration-200 border border-white/20 hover:border-white/30"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

