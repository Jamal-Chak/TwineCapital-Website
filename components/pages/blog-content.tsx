'use client'

import Link from 'next/link'
import { Calendar, Clock, ArrowRight, BookOpen, TrendingUp, Shield, Users } from 'lucide-react'

import { BlogPost } from '@/lib/blog'

const categories = [
  { name: 'All Posts', count: 0, icon: BookOpen }, // Count will be dynamic in a real app or passed in
  { name: 'Tax Compliance', count: 3, icon: Shield },
  { name: 'Technology', count: 2, icon: TrendingUp },
  { name: 'Banking', count: 1, icon: Users },
  { name: 'Planning', count: 1, icon: Calendar }
]

interface BlogContentProps {
  posts: BlogPost[]
}

export default function BlogContent({ posts }: BlogContentProps) {
  const featuredPost = posts.find(post => post.featured)
  const regularPosts = posts.filter(post => !post.featured)

  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-neutral-50 via-white to-neutral-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-neutral-900 mb-6">
              Resources &
              <span className="text-gradient-primary">Insights</span>
            </h1>
            <p className="text-xl text-neutral-600 leading-relaxed mb-8">
              Expert tips, business insights, and product updates to help South African
              businesses succeed with smart accounting.
            </p>
            <div className="inline-flex items-center gap-2 bg-secondary-50 px-4 py-2 rounded-full text-sm font-medium text-secondary-700 border border-secondary-200">
              <BookOpen className="h-4 w-4" />
              <span>{posts.length} articles to help your business grow</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-12 bg-white border-b border-neutral-200">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => {
              const Icon = category.icon
              return (
                <button
                  key={index}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-100 hover:bg-brand-100 hover:text-brand-700 text-neutral-700 rounded-full text-sm font-medium transition-colors duration-200"
                >
                  <Icon className="h-4 w-4" />
                  {category.name}
                  <span className="bg-neutral-200 text-neutral-600 text-xs px-2 py-1 rounded-full">
                    {category.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-16 bg-gradient-to-br from-brand-50 via-white to-brand-50">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <span className="inline-block bg-gradient-to-r from-brand-500 to-brand-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  Featured Article
                </span>
              </div>
              <div className="bg-white rounded-2xl shadow-lg border border-neutral-200 overflow-hidden">
                <div className="p-8 lg:p-12">
                  <div className="flex items-center gap-4 text-sm text-neutral-500 mb-4">
                    <span className="bg-brand-100 text-brand-700 px-3 py-1 rounded-full font-medium">
                      {featuredPost.category}
                    </span>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {new Date(featuredPost.date).toLocaleDateString('en-ZA', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {featuredPost.readTime}
                    </div>
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-bold font-heading text-neutral-900 mb-4 leading-tight">
                    {featuredPost.title}
                  </h2>

                  <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-brand-100 to-brand-200 rounded-full flex items-center justify-center">
                        {featuredPost.image}
                      </div>
                      <div>
                        <div className="font-medium text-neutral-900">{featuredPost.author}</div>
                        <div className="text-sm text-neutral-500">Product Manager</div>
                      </div>
                    </div>

                    <Link
                      href={`/blog/${featuredPost.slug}`}
                      className="btn-primary group inline-flex items-center gap-2"
                    >
                      Read Article
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-4">
              Latest Articles
            </h2>
            <p className="text-lg text-neutral-600">
              Stay updated with the latest accounting tips and business insights
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <article key={post.slug} className="card card-hover group">
                <div className="flex items-center gap-4 text-sm text-neutral-500 mb-4">
                  <span className="bg-neutral-100 text-neutral-700 px-3 py-1 rounded-full font-medium">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-neutral-900 mb-3 group-hover:text-brand-600 transition-colors duration-200 leading-tight">
                  {post.title}
                </h3>

                <p className="text-neutral-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-to-br from-brand-100 to-brand-200 rounded-full flex items-center justify-center text-sm">
                      {post.image}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-neutral-900">{post.author}</div>
                      <div className="text-xs text-neutral-500">
                        {new Date(post.date).toLocaleDateString('en-ZA', {
                          month: 'short',
                          day: 'numeric'
                        })}
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-brand-600 hover:text-brand-700 font-medium text-sm group-hover:translate-x-1 transition-transform duration-200"
                  >
                    Read more
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-br from-brand-600 via-brand-700 to-brand-800 text-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-6">
              Stay Updated
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Get the latest accounting tips, business insights, and product updates
              delivered straight to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-neutral-900 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-secondary-400"
              />
              <button className="btn-accent whitespace-nowrap">
                Subscribe
              </button>
            </div>
            <p className="text-sm text-white/70 mt-4">
              No spam, unsubscribe at any time. We respect your privacy.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
