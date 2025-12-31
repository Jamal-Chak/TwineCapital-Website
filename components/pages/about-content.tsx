'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Target, Users, Award, Globe, ArrowRight, Heart, Zap, ShieldCheck, TrendingUp } from 'lucide-react'

const teamMembers = [
  {
    name: 'Takudzwa Jonathan Chakombera',
    role: 'Founder & CEO',
    bio: 'Visionary entrepreneur from Zimbabwe, based in Benoni, Johannesburg. Known as a game changer in the fintech space, passionate about solving real-world problems with innovative software solutions.',
    image: '/images/founder.jpg',
    linkedin: '#'
  }
]

const milestones = [
  {
    year: '2022',
    title: 'Company Founded',
    description: 'TwineCapital was founded with a vision to revolutionize accounting for African businesses.'
  },
  {
    year: '2023',
    title: 'Beta Launch',
    description: 'Launched beta version with local businesses, receiving invaluable feedback and validation.'
  },
  {
    year: '2024',
    title: 'Official Launch',
    description: 'Official launch with core features: invoicing, expense tracking, and bank integration.'
  },
  {
    year: 'Future',
    title: 'Global Expansion',
    description: 'Expanding our footprint to empower businesses across the African continent and beyond.'
  }
]

const values = [
  {
    icon: Zap,
    title: 'Innovation',
    description: 'We challenge the status quo and build disruptive solutions that redefine financial management.'
  },
  {
    icon: Users,
    title: 'Accessibility',
    description: 'Financial tools should be simple, affordable, and available to everyone, everywhere.'
  },
  {
    icon: ShieldCheck,
    title: 'Trust',
    description: 'Security and compliance are at the heart of everything we do. Your data is safe with us.'
  },
  {
    icon: TrendingUp,
    title: 'Growth',
    description: 'We empower businesses and individuals to scale with confidence through intelligent tools.'
  }
]

const whyChooseUs = [
  {
    title: 'AI-Powered Insights',
    description: 'Predictive analytics that help you stay ahead of your finances.'
  },
  {
    title: 'Tailored for Africa',
    description: 'Built with local markets, currencies, and compliance in mind.'
  },
  {
    title: 'Scalable Solutions',
    description: 'From freelancers to enterprises, we grow with you.'
  },
  {
    title: 'Global Outlook',
    description: 'While rooted in Africa, our vision and standards are international.'
  }
]

export default function AboutContent() {
  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-neutral-900 mb-6">
              Redefining how you manage
              <span className="text-gradient-primary"> your finances</span>
            </h1>
            <p className="text-xl text-neutral-600 leading-relaxed mb-8">
              We build intelligent, AI-powered tools for accounting, invoicing, and expense tracking —
              designed to simplify complexity and empower growth.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are & Mission */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-900 mb-6">
                Who We Are
              </h2>
              <div className="space-y-6 text-lg text-neutral-600 leading-relaxed">
                <p>
                  TwineCapital is a fintech company redefining how businesses and individuals manage their finances.
                  We build intelligent, AI-powered tools for accounting, invoicing, expense tracking, and client payments.
                </p>
                <p>
                  Our mission is simple: to make financial management effortless, accessible, and future-ready
                  for startups, entrepreneurs, and everyday consumers across Africa and beyond.
                </p>
                <p>
                  We envision a future where startups thrive because financial management is no longer a burden,
                  and individuals feel empowered to take control of their money with smart, automated tools.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-brand-500 to-brand-600 rounded-2xl p-8 text-white shadow-xl">
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-lg leading-relaxed mb-6">
                  "Africa leads in fintech innovation, setting global standards for accessible,
                  AI-driven financial solutions."
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <Zap className="h-4 w-4 text-white" />
                    </div>
                    <span>Effortless Management</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <Globe className="h-4 w-4 text-white" />
                    </div>
                    <span>Global Standards</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Founder */}
      <section className="py-20 bg-neutral-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-900 mb-6">
              Meet the Founder
            </h2>
            <p className="text-lg text-neutral-600">
              The visionary driving force behind TwineCapital
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-neutral-100">
              <div className="md:flex">
                <div className="md:w-1/3 relative min-h-[400px] md:min-h-full bg-neutral-100">
                  <Image
                    src="/images/founder.jpg"
                    alt="Takudzwa Jonathan Chakombera"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8 md:w-2/3">
                  <h3 className="text-2xl font-bold text-neutral-900 mb-2">Takudzwa Jonathan Chakombera</h3>
                  <p className="text-brand-600 font-medium mb-4">Founder & CEO</p>
                  <div className="space-y-4 text-neutral-600 leading-relaxed">
                    <p>
                      A visionary entrepreneur from Zimbabwe, now based in Benoni, Johannesburg.
                      Takudzwa is known as a game changer and disruptor in the fintech space.
                    </p>
                    <p>
                      He believes in the power of technology to unlock opportunities for African
                      businesses and individuals, bridging gaps in financial accessibility and efficiency.
                    </p>
                    <p className="italic text-neutral-500">
                      "We are building tools that don't just solve problems, but transform the way
                      people think about money, business, and growth."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-900 mb-6">
              Our Values
            </h2>
            <p className="text-lg text-neutral-600">
              The core principles that guide our innovation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div key={index} className="text-center p-6 rounded-2xl hover:bg-neutral-50 transition-colors duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-brand-500 to-brand-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-brand-500/20">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">{value.title}</h3>
                  <p className="text-neutral-600">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why TwineCapital */}
      <section className="py-20 bg-neutral-900 text-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-6">
              Why TwineCapital?
            </h2>
            <p className="text-lg text-neutral-300">
              We're more than just a fintech company — we're a movement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="bg-neutral-800 p-8 rounded-2xl border border-neutral-700 hover:border-brand-500 transition-colors duration-300">
                <h3 className="text-xl font-bold mb-3 text-brand-400">{item.title}</h3>
                <p className="text-neutral-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Journey Ahead */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-900 mb-6">
              The Journey Ahead
            </h2>
            <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
              TwineCapital is building the future of finance. Join us as we disrupt the
              financial landscape and create a smarter, more connected future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="btn-primary text-lg px-8 py-4 group"
              >
                Join the Movement
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
