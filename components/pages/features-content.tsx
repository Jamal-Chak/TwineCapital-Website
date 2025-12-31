'use client'

import Link from 'next/link'
import {
  Calculator,
  TrendingUp,
  Shield,
  Zap,
  Users,
  FileText,
  BarChart3,
  CreditCard,
  ArrowRight,
  CheckCircle,
  Smartphone,
  Globe,
  Lock
} from 'lucide-react'

const featureCategories = [
  {
    title: 'Core Accounting',
    features: [
      {
        icon: Calculator,
        title: 'Smart Invoicing',
        description: 'Create professional invoices in seconds with automated reminders and payment tracking.',
        benefits: [
          'Custom invoice templates',
          'Automated payment reminders',
          'Multi-currency support',
          'Invoice status tracking',
          'Bulk invoice creation',
          'Client portal integration'
        ]
      },
      {
        icon: TrendingUp,
        title: 'Expense Tracking',
        description: 'Automatically categorize and track business expenses with AI-powered suggestions.',
        benefits: [
          'AI-powered categorization',
          'Receipt scanning and OCR',
          'VAT handling and tracking',
          'Real-time bank sync',
          'Expense approval workflows',
          'Tax-deductible insights'
        ]
      }
    ]
  },
  {
    title: 'Banking & Integration',
    features: [
      {
        icon: Shield,
        title: 'Bank Integration',
        description: 'Connect directly to South African banks for real-time transaction syncing.',
        benefits: [
          'All major SA banks supported',
          'Real-time transaction sync',
          'Bank-level security',
          '24/7 automated monitoring',
          'Transaction reconciliation',
          'Duplicate detection'
        ]
      },
      {
        icon: Globe,
        title: 'Third-party Integrations',
        description: 'Seamlessly connect with your existing business tools and services.',
        benefits: [
          'SARS eFiling integration',
          'Xero/QuickBooks sync',
          'PayFast & Stripe payments',
          'Microsoft 365 integration',
          'Google Workspace sync',
          'Slack notifications'
        ]
      }
    ]
  },
  {
    title: 'Reporting & Analytics',
    features: [
      {
        icon: BarChart3,
        title: 'Financial Reporting',
        description: 'Generate comprehensive reports with insights to drive your business forward.',
        benefits: [
          'Customizable dashboards',
          'Real-time financial insights',
          'Cash flow forecasting',
          'Profit & loss statements',
          'Balance sheet reports',
          'Export to Excel/PDF'
        ]
      },
      {
        icon: Users,
        title: 'Client Management',
        description: 'Keep track of all your clients, contacts, and business relationships.',
        benefits: [
          'Comprehensive contact management',
          'Project tracking per client',
          'Communication history',
          'Client portal access',
          'Payment tracking by client',
          'Client reporting'
        ]
      }
    ]
  },
  {
    title: 'Compliance & Security',
    features: [
      {
        icon: FileText,
        title: 'Tax Compliance',
        description: 'Stay compliant with South African tax regulations and automated VAT calculations.',
        benefits: [
          'South African VAT handling',
          'SARS compliance features',
          'Automated tax calculations',
          'Tax compliance alerts',
          'Audit trail maintenance',
          'Tax year-end reports'
        ]
      },
      {
        icon: Lock,
        title: 'Security & Privacy',
        description: 'Enterprise-grade security to protect your financial data.',
        benefits: [
          'Bank-level encryption',
          'Two-factor authentication',
          'Role-based access control',
          'Regular security audits',
          'GDPR compliance',
          'Data backup & recovery'
        ]
      }
    ]
  }
]

export default function FeaturesContent() {
  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-neutral-900 mb-6">
              Powerful features for{' '}
              <span className="text-gradient-primary">modern accounting</span>
            </h1>
            <p className="text-xl text-neutral-600 leading-relaxed mb-8">
              Everything you need to manage your finances efficiently, stay compliant,
              and grow your South African business.
            </p>
            <Link href="/contact" className="btn-primary text-lg px-8 py-4">
              Start Free Trial
            </Link>
          </div>
        </div>
      </section>

      {/* Features Sections */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="space-y-20">
            {featureCategories.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <div className="text-center mb-16">
                  <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-900 mb-4">
                    {category.title}
                  </h2>
                  <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                    Comprehensive tools designed specifically for South African businesses
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  {category.features.map((feature, featureIndex) => {
                    const Icon = feature.icon
                    return (
                      <div key={featureIndex} className="card card-hover">
                        <div className="flex items-start gap-6">
                          <div className="w-16 h-16 bg-gradient-to-br from-brand-500 to-brand-600 rounded-xl flex items-center justify-center flex-shrink-0">
                            <Icon className="h-8 w-8 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-2xl font-semibold text-neutral-900 mb-3">
                              {feature.title}
                            </h3>
                            <p className="text-neutral-600 mb-6 leading-relaxed">
                              {feature.description}
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {feature.benefits.map((benefit, benefitIndex) => (
                                <div key={benefitIndex} className="flex items-center gap-3">
                                  <CheckCircle className="h-4 w-4 text-secondary-500 flex-shrink-0" />
                                  <span className="text-sm text-neutral-700">{benefit}</span>
                                </div>
                              ))}
                            </div>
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

      {/* Integration Section */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-900 mb-6">
              Seamless integrations with
              <span className="text-gradient-secondary"> your favorite tools</span>
            </h2>
            <p className="text-lg text-neutral-600">
              TwineCapital connects with the services you already use, making your workflow even smoother.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-16">
            {[
              'Standard Bank', 'ABSA', 'FNB', 'Nedbank', 'Capitec',
              'SARS eFiling', 'Xero', 'QuickBooks', 'PayFast', 'Stripe',
              'Microsoft 365', 'Google Workspace', 'Slack', 'WhatsApp Business', 'Zoom'
            ].map((integration, index) => (
              <div key={index} className="bg-white rounded-lg p-6 text-center border border-neutral-200 hover:shadow-md transition-all duration-200">
                <div className="text-lg font-semibold text-neutral-700">{integration}</div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/contact" className="btn-secondary text-lg px-8 py-4">
              Request Integration
            </Link>
          </div>
        </div>
      </section>

      {/* Mobile App Section */}
      <section className="py-20 bg-neutral-900 text-white overflow-hidden">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-sm font-medium border border-brand-500/30">
                <Smartphone className="h-4 w-4" />
                <span>Coming Soon</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading">
                Manage your business from your pocket
              </h2>
              <p className="text-xl text-neutral-400 leading-relaxed">
                The TwineCapital mobile app brings the power of our platform to your fingertips. Scan receipts, send invoices, and check your cash flow on the go.
              </p>

              <div className="space-y-4">
                {[
                  'Scan receipts instantly with OCR',
                  'Create and send invoices in seconds',
                  'Real-time notifications for payments',
                  'Biometric security (FaceID/TouchID)'
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-brand-500 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-neutral-300">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link href="/waitlist" className="btn-primary inline-flex items-center gap-2">
                  Join Mobile Beta
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="flex-1 relative">
              <div className="relative z-10 mx-auto border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-xl">
                <div className="h-[32px] w-[3px] bg-gray-800 absolute -left-[17px] top-[72px] rounded-l-lg"></div>
                <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[124px] rounded-l-lg"></div>
                <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[178px] rounded-l-lg"></div>
                <div className="h-[64px] w-[3px] bg-gray-800 absolute -right-[17px] top-[142px] rounded-r-lg"></div>
                <div className="rounded-[2rem] overflow-hidden w-[272px] h-[572px] bg-white relative">
                  {/* Mock App UI */}
                  <div className="bg-brand-600 h-32 p-6 text-white">
                    <div className="flex justify-between items-center mb-6">
                      <div className="w-8 h-8 bg-white/20 rounded-full"></div>
                      <div className="w-8 h-8 bg-white/20 rounded-full"></div>
                    </div>
                    <div className="text-2xl font-bold">R 45,200.00</div>
                    <div className="text-brand-200 text-sm">Available Balance</div>
                  </div>
                  <div className="p-4 space-y-4">
                    <div className="flex gap-4 overflow-x-auto pb-2">
                      <div className="w-24 h-24 bg-neutral-100 rounded-xl flex-shrink-0"></div>
                      <div className="w-24 h-24 bg-neutral-100 rounded-xl flex-shrink-0"></div>
                      <div className="w-24 h-24 bg-neutral-100 rounded-xl flex-shrink-0"></div>
                    </div>
                    <div className="space-y-3">
                      <div className="h-16 bg-neutral-50 rounded-xl border border-neutral-100"></div>
                      <div className="h-16 bg-neutral-50 rounded-xl border border-neutral-100"></div>
                      <div className="h-16 bg-neutral-50 rounded-xl border border-neutral-100"></div>
                      <div className="h-16 bg-neutral-50 rounded-xl border border-neutral-100"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-500/20 rounded-full blur-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-brand-600 via-brand-700 to-brand-800 text-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-6">
              Ready to experience these features?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Start your free trial today and see how TwineCapital can transform your accounting process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="btn-accent text-lg px-8 py-4 group"
              >
                Start Free Trial
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="bg-white/10 hover:bg-white/20 text-white font-medium py-4 px-8 rounded-lg transition-all duration-200 border border-white/20 hover:border-white/30"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
