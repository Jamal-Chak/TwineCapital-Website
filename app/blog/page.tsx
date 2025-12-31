import type { Metadata } from 'next'
import BlogContent from '@/components/pages/blog-content'

export const metadata: Metadata = {
  title: 'Resources & Blog - Accounting Tips & TwineCapital Updates',
  description: 'Discover accounting tips, business insights, and TwineCapital product updates. Expert resources for South African businesses to improve their financial management.',
  keywords: 'accounting blog, business tips, TwineCapital updates, SA business resources, accounting guides',
}

import { getSortedPostsData } from '@/lib/blog'

export default function BlogPage() {
  const posts = getSortedPostsData()

  return (
    <>
      <BlogContent posts={posts} />
    </>
  )
}
