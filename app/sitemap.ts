import { MetadataRoute } from 'next'
import { getSortedPostsData } from '@/lib/blog'

export default function sitemap(): MetadataRoute.Sitemap {
    const posts = getSortedPostsData()
    const baseUrl = 'https://twinecapital.com'

    const blogPosts = posts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
    }))

    const routes = [
        '',
        '/about',
        '/features',
        '/pricing',
        '/blog',
        '/contact',
        '/careers',
        '/community',
        '/cookies',
        '/deck',
        '/docs',
        '/faq',
        '/gdpr',
        '/integrations',
        '/investors',
        '/investors-relations',
        '/login',
        '/press',
        '/privacy',
        '/security',
        '/solutions',
        '/support',
        '/terms',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: route === '' ? 1 : 0.8,
    }))

    return [...routes, ...blogPosts]
}
