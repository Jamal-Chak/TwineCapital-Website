'use client'

import { Mail, Phone, MapPin, Clock, Send, CheckCircle, User, Building, MessageSquare } from 'lucide-react'
import { useFormState, useFormStatus } from 'react-dom'
import { submitContactForm } from '@/lib/actions'

const contactMethods = [
  {
    icon: Mail,
    title: 'Email Us',
    description: 'Send us an email and we\'ll respond within 24 hours',
    contact: 'twineenginehub@yahoo.com',
    action: 'mailto:twineenginehub@yahoo.com'
  },
  {
    icon: Phone,
    title: 'Call Us',
    description: 'Speak directly with our team during business hours',
    contact: '+27 81 613 1222',
    action: 'tel:+27816131222'
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    description: 'Our headquarters in Benoni',
    contact: '57 Railway Ave, Kleinfontein 67-Ir, Benoni, 1500',
    action: 'https://maps.google.com/maps?q=57%20Railway%20Ave%2C%20Kleinfontein%2067-Ir%2C%20Benoni%2C%201500'
  },
  {
    icon: Clock,
    title: 'Business Hours',
    description: 'We\'re available to help during these hours',
    contact: 'Mon-Fri: 8AM-6PM SAST',
    action: '#'
  }
]

const faqs = [
  {
    question: 'How quickly can I get started?',
    answer: 'You can start your free trial immediately. Our onboarding process takes less than 10 minutes, and our support team is available to help you every step of the way.'
  },
  {
    question: 'Do you offer training?',
    answer: 'Yes! We provide comprehensive training for all new users, including live demos, video tutorials, and dedicated onboarding sessions for enterprise customers.'
  },
  {
    question: 'Is my data secure?',
    answer: 'Absolutely. We use bank-level encryption, are compliant with South African data protection regulations, and perform daily backups to ensure your data is always safe.'
  },
  {
    question: 'Can I import my existing data?',
    answer: 'Yes! We support data import from most major accounting software including Xero, QuickBooks, and CSV files. Our team can help with the migration process.'
  }
]

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full btn-primary group disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {pending ? (
        'Sending...'
      ) : (
        <>
          Send Message
          <Send className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </>
      )}
    </button>
  )
}

export default function ContactContent() {
  const [state, formAction] = useFormState(submitContactForm, {
    success: false,
    message: '',
  })

  if (state.success) {
    return (
      <div className="flex-1 min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
        <div className="max-w-md mx-auto text-center p-8">
          <div className="w-16 h-16 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-neutral-900 mb-4">Thank you for your interest!</h2>
          <p className="text-neutral-600 mb-6">
            We've received your message and will get back to you within 24 hours.
            In the meantime, feel free to explore our features or start your free trial.
          </p>
          <div className="space-y-4">
            <button
              onClick={() => window.location.reload()}
              className="btn-secondary w-full"
            >
              Send Another Message
            </button>
            <a href="/contact" className="btn-primary w-full block text-center">
              Start Free Trial
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-neutral-900 mb-6">
              Let's start your{' '}
              <span className="text-gradient-primary">accounting journey</span>
            </h1>
            <p className="text-xl text-neutral-600 leading-relaxed mb-8">
              Ready to transform your accounting process? Our team is here to help you get started
              with TwineCapital and answer any questions you may have.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {contactMethods.map((method, index) => {
              const Icon = method.icon
              return (
                <div key={index} className="text-center group cursor-pointer" onClick={() => method.action !== '#' && window.open(method.action)}>
                  <div className="w-16 h-16 bg-gradient-to-br from-brand-500 to-brand-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-200">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">{method.title}</h3>
                  <p className="text-neutral-600 text-sm mb-2">{method.description}</p>
                  <p className="text-brand-600 font-medium">{method.contact}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] w-full bg-neutral-100">
        <iframe
          width="100%"
          height="100%"
          style={{ border: 0 }}
          src="https://maps.google.com/maps?q=57%20Railway%20Ave%2C%20Kleinfontein%2067-Ir%2C%20Benoni%2C%201500&t=&z=15&ie=UTF8&iwloc=&output=embed"
          title="TwineCapital Location"
          className="w-full h-full transition-all duration-500"
        ></iframe>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-neutral-900 mb-6">Get in Touch</h2>
                <form action={formAction} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-5 w-5 text-neutral-400" />
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          className="w-full pl-10 pr-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                          placeholder="John Doe"
                        />
                      </div>
                      {state.errors?.name && <p className="text-red-500 text-sm mt-1">{state.errors.name[0]}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-5 w-5 text-neutral-400" />
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          className="w-full pl-10 pr-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                          placeholder="john@company.com"
                        />
                      </div>
                      {state.errors?.email && <p className="text-red-500 text-sm mt-1">{state.errors.email[0]}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-neutral-700 mb-2">
                        Company Name
                      </label>
                      <div className="relative">
                        <Building className="absolute left-3 top-3 h-5 w-5 text-neutral-400" />
                        <input
                          type="text"
                          id="company"
                          name="company"
                          className="w-full pl-10 pr-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                          placeholder="Your Company"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-2">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-5 w-5 text-neutral-400" />
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          className="w-full pl-10 pr-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                          placeholder="+27 XX XXX XXXX"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="interest" className="block text-sm font-medium text-neutral-700 mb-2">
                      What are you interested in?
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                    >
                      <option value="trial">Free Trial</option>
                      <option value="demo">Product Demo</option>
                      <option value="enterprise">Enterprise Solutions</option>
                      <option value="support">Technical Support</option>
                      <option value="partnership">Partnership Opportunities</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2">
                      Message
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 h-5 w-5 text-neutral-400" />
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                        className="w-full pl-10 pr-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                        placeholder="Tell us more about your needs..."
                      />
                    </div>
                    {state.errors?.message && <p className="text-red-500 text-sm mt-1">{state.errors.message[0]}</p>}
                  </div>

                  <SubmitButton />
                  {state.message && !state.success && <p className="text-red-500 text-center">{state.message}</p>}
                </form>
              </div>
            </div>

            {/* Additional Information */}
            <div className="space-y-8">
              {/* Quick Actions */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-xl font-bold text-neutral-900 mb-6">Quick Actions</h3>
                <div className="space-y-4">
                  <a
                    href="/features"
                    className="block p-4 border border-neutral-200 rounded-lg hover:border-brand-300 hover:bg-brand-50 transition-colors duration-200"
                  >
                    <div className="font-semibold text-neutral-900">Explore Features</div>
                    <div className="text-sm text-neutral-600">See what TwineCapital can do for your business</div>
                  </a>
                  <a
                    href="/pricing"
                    className="block p-4 border border-neutral-200 rounded-lg hover:border-brand-300 hover:bg-brand-50 transition-colors duration-200"
                  >
                    <div className="font-semibold text-neutral-900">View Pricing</div>
                    <div className="text-sm text-neutral-600">Transparent pricing for every business size</div>
                  </a>
                  <a
                    href="/about"
                    className="block p-4 border border-neutral-200 rounded-lg hover:border-brand-300 hover:bg-brand-50 transition-colors duration-200"
                  >
                    <div className="font-semibold text-neutral-900">About TwineCapital</div>
                    <div className="text-sm text-neutral-600">Learn more about our mission and team</div>
                  </a>
                </div>
              </div>

              {/* FAQ */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-xl font-bold text-neutral-900 mb-6">Frequently Asked Questions</h3>
                <div className="space-y-6">
                  {faqs.map((faq, index) => (
                    <div key={index}>
                      <h4 className="font-semibold text-neutral-900 mb-2">{faq.question}</h4>
                      <p className="text-sm text-neutral-600">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Support Hours */}
              <div className="bg-gradient-to-br from-brand-500 to-brand-600 rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold mb-4">Need Immediate Help?</h3>
                <p className="text-white/90 mb-4">
                  Our support team is available during business hours to help you get started quickly.
                </p>
                <div className="space-y-2 text-sm">
                  <div>Monday - Friday: 8:00 AM - 6:00 PM SAST</div>
                  <div>Saturday: 9:00 AM - 1:00 PM SAST</div>
                  <div>Sunday: Closed</div>
                </div>
                <div className="mt-4 pt-4 border-t border-white/20">
                  <a href="tel:+27816131222" className="inline-flex items-center gap-2 text-white hover:text-white/80 transition-colors">
                    <Phone className="h-4 w-4" />
                    Call now: +27 81 613 1222
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
