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
  ArrowRight,
  CheckCircle
} from 'lucide-react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const features = [
  {
    icon: Calculator,
    title: 'Smart Invoicing',
    description: 'Create professional invoices in seconds with automated reminders and payment tracking.',
    benefits: ['Custom templates', 'Automated reminders', 'Payment tracking', 'Multi-currency support'],
    color: 'brand'
  },
  {
    icon: TrendingUp,
    title: 'Expense Tracking',
    description: 'Automatically categorize and track business expenses with AI-powered suggestions.',
    benefits: ['Auto-categorization', 'Receipt scanning', 'VAT handling', 'Real-time sync'],
    color: 'secondary'
  },
  {
    icon: Shield,
    title: 'Bank Integration',
    description: 'Connect directly to South African banks for real-time transaction syncing.',
    benefits: ['Major SA banks', 'Real-time sync', 'Secure connections', '24/7 monitoring'],
    color: 'accent'
  },
  {
    icon: BarChart3,
    title: 'Financial Reporting',
    description: 'Generate comprehensive reports with insights to drive your business forward.',
    benefits: ['Custom reports', 'Real-time dashboards', 'Export options', 'Tax reports'],
    color: 'brand'
  },
  {
    icon: Users,
    title: 'Client Management',
    description: 'Keep track of all your clients, contacts, and business relationships in one place.',
    benefits: ['Contact management', 'Project tracking', 'Communication history', 'Client portal'],
    color: 'secondary'
  },
  {
    icon: FileText,
    title: 'Tax Compliance',
    description: 'Stay compliant with South African tax regulations and automated VAT calculations.',
    benefits: ['VAT handling', 'Tax calculations', 'Compliance alerts', 'Audit trails'],
    color: 'accent'
  }
]

const integrations = [
  'Standard Bank', 'ABSA', 'FNB', 'Nedbank', 'Capitec',
  'SARS eFiling', 'Xero', 'QuickBooks', 'PayFast', 'Stripe'
]

export default function FeaturesSection() {
  return (
    <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
      <div className="container-custom relative z-10">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-neutral-900 mb-6"
          >
            Everything you need to
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-secondary-500"> manage your finances</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-neutral-600 leading-relaxed"
          >
            From invoicing to tax compliance, TwineCapital provides all the tools
            South African businesses need to streamline their accounting processes.
          </motion.p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon
            const colorClasses = {
              brand: 'from-brand-500 to-brand-600 text-brand-600 bg-brand-50 border-brand-200',
              secondary: 'from-secondary-500 to-secondary-600 text-secondary-600 bg-secondary-50 border-secondary-200',
              accent: 'from-accent-500 to-accent-600 text-accent-600 bg-accent-50 border-accent-200'
            }

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:border-brand-300 group">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${colorClasses[feature.color as keyof typeof colorClasses].split(' ')[0]} ${colorClasses[feature.color as keyof typeof colorClasses].split(' ')[1]} flex items-center justify-center border ${colorClasses[feature.color as keyof typeof colorClasses].split(' ').slice(2).join(' ')} group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-neutral-600 mb-4 leading-relaxed">
                        {feature.description}
                      </p>
                      <ul className="space-y-2">
                        {feature.benefits.map((benefit, benefitIndex) => (
                          <li key={benefitIndex} className="flex items-center gap-2 text-sm text-neutral-600">
                            <CheckCircle className="h-4 w-4 text-secondary-500 flex-shrink-0" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Integration logos */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="border-t border-neutral-200 pt-16"
        >
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-neutral-500 uppercase tracking-wide mb-8">
              Integrates with your favorite tools
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
              {integrations.map((integration, index) => (
                <div key={index} className="text-lg font-semibold text-neutral-400 hover:text-neutral-600 transition-colors duration-200">
                  {integration}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* How it works */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h3 className="text-2xl sm:text-3xl font-bold font-heading text-neutral-900 mb-4">
              Get started in 3 simple steps
            </h3>
            <p className="text-lg text-neutral-600">
              From setup to first invoice, we'll guide you through the process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Connect Your Bank", desc: "Securely link your South African bank account for automatic transaction import.", color: "brand" },
              { title: "Import Your Data", desc: "Import existing invoices, expenses, and financial data from your current system.", color: "secondary" },
              { title: "Start Accounting", desc: "Begin creating invoices, tracking expenses, and generating reports instantly.", color: "accent" }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="text-center group"
              >
                <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-${step.color}-500 to-${step.color}-600 rounded-full flex items-center justify-center shadow-lg shadow-${step.color}-500/30 group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-2xl font-bold text-white">{index + 1}</span>
                </div>
                <h4 className="text-xl font-semibold text-neutral-900 mb-3">{step.title}</h4>
                <p className="text-neutral-600">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-16"
        >
          <Link href="/features">
            <Button size="lg" className="group gap-2">
              Explore All Features
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
