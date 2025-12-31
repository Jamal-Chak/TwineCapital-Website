'use client'

import { Star, Quote } from 'lucide-react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { useCountUp } from '@/lib/hooks/use-scroll-animation'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Small Business Owner',
    company: 'Johnson Consulting',
    content: 'TwineCapital has transformed how I manage my finances. The SA tax compliance features are exactly what I needed, and the bank integration saves me hours every week.',
    rating: 5,
    image: '👩‍💼'
  },
  {
    name: 'Michael Chen',
    role: 'Freelance Designer',
    company: 'Studio MC',
    content: 'As a freelancer, I needed something simple yet powerful. TwineCapital\'s smart invoicing and expense tracking have made my life so much easier. Highly recommended!',
    rating: 5,
    image: '👨‍💻'
  },
  {
    name: 'Lisa Ndaba',
    role: 'Managing Director',
    company: 'CapeTech Solutions',
    content: 'The AI-powered categorization and real-time bank sync are game-changers. Our accounting processes are now 10x faster, and we have better insights into our finances.',
    rating: 5,
    image: '👩‍💼'
  },
  {
    name: 'David Patel',
    role: 'E-commerce Entrepreneur',
    company: 'Online Solutions SA',
    content: 'Finally, an accounting software that understands South African businesses. The multi-currency support and VAT handling are perfect for our export business.',
    rating: 5,
    image: '👨‍💼'
  },
  {
    name: 'Nomsa Mokoena',
    role: 'Restaurant Owner',
    company: 'Taste of Africa',
    content: 'Managing a restaurant\'s finances can be complex, but TwineCapital makes it simple. The client management and expense tracking features are incredible.',
    rating: 5,
    image: '👩‍🍳'
  },
  {
    name: 'James Wilson',
    role: 'Construction Contractor',
    company: 'Wilson Building Co.',
    content: 'TwineCapital helps me track project costs, manage client invoices, and stay on top of tax obligations. It\'s like having a full-time accountant on my team.',
    rating: 5,
    image: '👷‍♂️'
  }
]

const stats = [
  {
    number: 500,
    suffix: '+',
    label: 'Happy Customers',
    description: 'South African businesses trust TwineCapital'
  },
  {
    number: 2.5,
    suffix: 'M+',
    label: 'Invoices Generated',
    description: 'Professional invoices created through our platform'
  },
  {
    number: 99.9,
    suffix: '%',
    label: 'Uptime Guarantee',
    description: 'Reliable service when you need it most'
  },
  {
    number: 4.9,
    suffix: '/5',
    label: 'Customer Rating',
    description: 'Based on verified customer reviews'
  }
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-32 bg-neutral-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] -left-[10%] w-[40%] h-[40%] rounded-full bg-brand-400/5 blur-3xl" />
        <div className="absolute bottom-[20%] -right-[10%] w-[40%] h-[40%] rounded-full bg-secondary-400/5 blur-3xl" />
      </div>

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
            Loved by
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-500 to-brand-500"> South African</span> businesses
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-neutral-600 leading-relaxed"
          >
            See what our customers are saying about TwineCapital and how it's
            transforming their accounting processes.
          </motion.p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full pt-10 relative hover:border-brand-200">
                {/* Quote icon */}
                <div className="absolute -top-4 left-6">
                  <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-brand-600 rounded-full flex items-center justify-center shadow-lg shadow-brand-500/30">
                    <Quote className="h-4 w-4 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div>
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-accent-500 text-accent-500" />
                    ))}
                  </div>

                  {/* Testimonial text */}
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    "{testimonial.content}"
                  </p>

                  {/* Author info */}
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-12 h-12 bg-gradient-to-br from-brand-100 to-brand-200 rounded-full flex items-center justify-center text-2xl">
                      {testimonial.image}
                    </div>
                    <div>
                      <div className="font-semibold text-neutral-900">{testimonial.name}</div>
                      <div className="text-sm text-neutral-600">
                        {testimonial.role} at {testimonial.company}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-xl shadow-neutral-200/50 border border-neutral-200 p-8 lg:p-12"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <StatCard key={index} stat={stat} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 text-center"
        >
          <p className="text-sm font-medium text-neutral-500 uppercase tracking-wide mb-8">
            Trusted by businesses across South Africa
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 text-neutral-400">
            {['🏢 Small Businesses', '🛒 E-commerce', '🏗️ Construction', '🍽️ Restaurants', '💻 Freelancers', '🏥 Healthcare'].map((badge, index) => (
              <div
                key={index}
                className="text-lg font-semibold hover:text-neutral-600 transition-colors duration-200 cursor-default"
              >
                {badge}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// StatCard component with count-up animation
function StatCard({ stat, index }: { stat: any, index: number }) {
  const { count } = useCountUp(stat.number)

  return (
    <div className="text-center">
      <div className="text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-brand-400 mb-2">
        {stat.number >= 1 && stat.number < 10 ? count.toFixed(1) : count}{stat.suffix}
      </div>
      <div className="text-lg font-semibold text-neutral-900 mb-1">
        {stat.label}
      </div>
      <div className="text-sm text-neutral-600">
        {stat.description}
      </div>
    </div>
  )
}
