'use client'

import Link from 'next/link'
import { ArrowRight, Play, Star, CheckCircle, TrendingUp, Shield, Zap } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden bg-neutral-50">
      {/* Background gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-brand-400/10 blur-3xl animate-pulse-slow" />
        <div className="absolute top-[10%] -right-[10%] w-[40%] h-[40%] rounded-full bg-secondary-400/10 blur-3xl animate-pulse-slow animation-delay-1000" />
        <div className="absolute -bottom-[20%] left-[20%] w-[60%] h-[60%] rounded-full bg-accent-400/5 blur-3xl animate-pulse-slow animation-delay-2000" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      <div className="relative container-custom pt-24 pb-20 lg:pt-32 lg:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-brand-700 border border-brand-100 shadow-sm"
            >
              <Star className="h-4 w-4 fill-brand-500 text-brand-500" />
              <span>Built for South African Businesses</span>
            </motion.div>

            {/* Main heading */}
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-neutral-900 leading-[1.1] tracking-tight">
                AI-Powered Accounting <br />
                <span className="text-neutral-500">Made Simple for</span> <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-secondary-500">
                  African Business
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-neutral-600 leading-relaxed max-w-lg">
                Experience the future of finance with automation, accuracy, and time savings.
                Streamline invoicing, expenses, and reporting with TwineCapital's intelligent software.
              </p>
            </div>

            {/* Value propositions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: Shield, text: "SA Tax Compliance" },
                { icon: Zap, text: "Bank Integration" },
                { icon: TrendingUp, text: "AI-Powered Insights" },
                { icon: CheckCircle, text: "User-Friendly" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + (index * 0.1), duration: 0.5 }}
                  className="flex items-center gap-3"
                >
                  <div className="p-1.5 rounded-full bg-brand-50 text-brand-600">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <span className="text-neutral-700 font-medium">{item.text}</span>
                </motion.div>
              ))}
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/contact">
                <Button size="lg" className="w-full sm:w-auto gap-2 group">
                  Start Free Trial
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto gap-2">
                  <Play className="h-4 w-4" />
                  Book Demo
                </Button>
              </Link>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex items-center gap-8 pt-8 border-t border-neutral-200"
            >
              <div>
                <div className="text-2xl font-bold text-neutral-900">500+</div>
                <div className="text-sm text-neutral-500 font-medium">Happy Businesses</div>
              </div>
              <div className="w-px h-10 bg-neutral-200" />
              <div>
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent-500 text-accent-500" />
                  ))}
                </div>
                <div className="text-sm text-neutral-500 font-medium">4.9/5 Rating</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right column - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            <div className="relative w-full max-w-[600px]">
              {/* Main Dashboard Card */}
              <Card className="relative z-10 overflow-hidden !p-0 border-neutral-200/60 shadow-2xl shadow-brand-900/10">
                {/* Window Controls */}
                <div className="bg-white border-b border-neutral-100 px-4 py-3 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                    <div className="w-3 h-3 rounded-full bg-green-400/80" />
                  </div>
                  <div className="ml-4 px-3 py-1 bg-neutral-50 rounded-md text-[10px] text-neutral-400 font-medium w-full max-w-[200px] flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-neutral-200" />
                    twinecapital.com/dashboard
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="p-6 bg-neutral-50/50 min-h-[400px]">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-lg font-bold text-neutral-900">Overview</h3>
                      <p className="text-xs text-neutral-500">Welcome back, Administrator</p>
                    </div>
                    <Button variant="outline" size="sm" className="h-8 text-xs">Export Report</Button>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-white p-4 rounded-xl border border-neutral-100 shadow-sm">
                      <div className="text-xs text-neutral-500 mb-1">Total Revenue</div>
                      <div className="text-2xl font-bold text-neutral-900">R 84,230</div>
                      <div className="text-xs text-green-600 font-medium flex items-center gap-1 mt-1">
                        <TrendingUp className="h-3 w-3" /> +12.5% vs last month
                      </div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-neutral-100 shadow-sm">
                      <div className="text-xs text-neutral-500 mb-1">Expenses</div>
                      <div className="text-2xl font-bold text-neutral-900">R 12,450</div>
                      <div className="text-xs text-brand-600 font-medium flex items-center gap-1 mt-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-500" /> Under budget
                      </div>
                    </div>
                  </div>

                  {/* Chart Area */}
                  <div className="bg-white p-4 rounded-xl border border-neutral-100 shadow-sm mb-4 h-32 flex items-end justify-between gap-2 px-6 pb-2">
                    {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 0.5 + (i * 0.1), duration: 0.8, ease: "easeOut" }}
                        className="w-full bg-brand-100 rounded-t-sm relative group"
                      >
                        <div className="absolute bottom-0 w-full bg-brand-500 rounded-t-sm transition-all duration-500 group-hover:bg-brand-600" style={{ height: '40%' }} />
                      </motion.div>
                    ))}
                  </div>

                  {/* Recent Activity */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-neutral-100 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-xs font-bold">IP</div>
                        <div>
                          <div className="text-sm font-medium text-neutral-900">Invoice Paid</div>
                          <div className="text-[10px] text-neutral-500">TechSolutions Ltd</div>
                        </div>
                      </div>
                      <div className="text-sm font-semibold text-green-600">+R 4,500</div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 z-20"
              >
                <Card className="!p-3 flex items-center gap-3 shadow-xl shadow-brand-900/10 border-brand-100">
                  <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center">
                    <Zap className="h-5 w-5 text-brand-600" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-neutral-900">AI Insights</div>
                    <div className="text-xs text-neutral-500">Optimization ready</div>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -left-6 z-20"
              >
                <Card className="!p-3 flex items-center gap-3 shadow-xl shadow-brand-900/10 border-green-100">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-neutral-900">Tax Compliant</div>
                    <div className="text-xs text-neutral-500">SARS Ready</div>
                  </div>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
