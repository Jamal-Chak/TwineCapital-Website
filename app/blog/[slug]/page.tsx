import { getPostData, getSortedPostsData } from '@/lib/blog'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import { MDXRemote } from 'next-mdx-remote/rsc'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react'
import { Metadata } from 'next'

interface Props {
    params: {
        slug: string
    }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const post = getPostData(params.slug)
    return {
        title: `${post.title} | TwineCapital Blog`,
        description: post.excerpt,
        openGraph: {
            title: post.title,
            description: post.excerpt,
            type: 'article',
            publishedTime: post.date,
            authors: [post.author],
        },
    }
}

export async function generateStaticParams() {
    const posts = getSortedPostsData()
    return posts.map((post) => ({
        slug: post.slug,
    }))
}

export default function BlogPost({ params }: Props) {
    const post = getPostData(params.slug)

    return (
        <>
            <Header />
            <main className="flex-1 bg-white">
                {/* Article Header */}
                <div className="bg-neutral-50 border-b border-neutral-200 py-16 lg:py-24">
                    <div className="container-custom max-w-4xl">
                        <Link
                            href="/blog"
                            className="inline-flex items-center text-sm font-medium text-neutral-600 hover:text-brand-600 mb-8 group"
                        >
                            <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                            Back to Blog
                        </Link>

                        <div className="flex items-center gap-4 text-sm text-neutral-500 mb-6">
                            <span className="bg-brand-100 text-brand-700 px-3 py-1 rounded-full font-medium">
                                {post.category}
                            </span>
                            <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                {new Date(post.date).toLocaleDateString('en-ZA', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4" />
                                {post.readTime}
                            </div>
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-neutral-900 mb-6 leading-tight">
                            {post.title}
                        </h1>

                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-brand-100 to-brand-200 rounded-full flex items-center justify-center text-lg">
                                {post.image}
                            </div>
                            <div>
                                <div className="font-medium text-neutral-900">{post.author}</div>
                                <div className="text-sm text-neutral-500">TwineCapital Team</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Article Content */}
                <div className="py-16 lg:py-24">
                    <div className="container-custom max-w-3xl">
                        <article className="prose prose-lg prose-neutral prose-headings:font-heading prose-headings:font-bold prose-a:text-brand-600 hover:prose-a:text-brand-700 max-w-none">
                            <MDXRemote source={post.content} />
                        </article>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    )
}
