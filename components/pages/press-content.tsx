'use client'

import { Download, Mail, ExternalLink, Image as ImageIcon, FileText } from 'lucide-react'
import Link from 'next/link'

const news = [
    {
        date: 'Nov 15, 2025',
        source: 'TechCrunch',
        title: 'TwineCapital raises Seed Round to automate accounting for African SMEs',
        link: '#'
    },
    {
        date: 'Oct 02, 2025',
        source: 'Disrupt Africa',
        title: 'The Fintech 50: Startups to watch in 2026',
        link: '#'
    },
    {
        date: 'Sep 10, 2025',
        source: 'VentureBurn',
        title: 'How AI is changing the financial landscape in South Africa',
        link: '#'
    }
]

const assets = [
    {
        name: 'Logo Pack',
        format: 'SVG, PNG',
        size: '2.4 MB',
        icon: ImageIcon
    },
    {
        name: 'Brand Guidelines',
        format: 'PDF',
        size: '12 MB',
        icon: FileText
    },
    {
        name: 'Founder Photos',
        format: 'JPG',
        size: '45 MB',
        icon: ImageIcon
    },
    {
        name: 'Product Screenshots',
        format: 'PNG',
        size: '18 MB',
        icon: ImageIcon
    }
]

export default function PressContent() {
    return (
        <div className="flex-1">
            {/* Hero Section */}
            <section className="py-20 lg:py-32 bg-white border-b border-neutral-100">
                <div className="container-custom">
                    <div className="max-w-4xl">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-neutral-900 mb-6">
                            Newsroom
                        </h1>
                        <p className="text-xl text-neutral-600 leading-relaxed max-w-2xl mb-8">
                            Latest updates, press releases, and resources for the media.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="#assets" className="btn-secondary">
                                Download Media Kit
                            </Link>
                            <Link href="mailto:press@twinecapital.com" className="btn-secondary bg-white border-neutral-300 hover:bg-neutral-50">
                                Contact Press Team
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Recent News */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <h2 className="text-2xl font-bold font-heading text-neutral-900 mb-8">In the News</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {news.map((item, index) => (
                            <Link key={index} href={item.link} className="group block bg-neutral-50 p-8 rounded-2xl border border-neutral-100 hover:border-brand-200 hover:shadow-lg transition-all">
                                <div className="text-sm font-medium text-brand-600 mb-2">
                                    {item.source} • {item.date}
                                </div>
                                <h3 className="text-xl font-bold text-neutral-900 mb-4 group-hover:text-brand-700 transition-colors">
                                    {item.title}
                                </h3>
                                <div className="flex items-center gap-2 text-sm text-neutral-500 font-medium">
                                    Read Article <ExternalLink className="h-3 w-3" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Brand Assets */}
            <section id="assets" className="py-20 bg-neutral-900 text-white">
                <div className="container-custom">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h2 className="text-3xl font-bold font-heading mb-2">Brand Assets</h2>
                            <p className="text-neutral-400">Official logos, photos, and guidelines.</p>
                        </div>
                        <button className="btn-primary hidden md:flex items-center gap-2">
                            <Download className="h-4 w-4" />
                            Download All
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {assets.map((asset, index) => (
                            <div key={index} className="bg-neutral-800 p-6 rounded-xl border border-neutral-700 hover:border-neutral-600 transition-colors group cursor-pointer">
                                <div className="w-12 h-12 bg-neutral-700 rounded-lg flex items-center justify-center mb-4 text-neutral-300 group-hover:text-white transition-colors">
                                    <asset.icon className="h-6 w-6" />
                                </div>
                                <h3 className="font-bold text-white mb-1">{asset.name}</h3>
                                <div className="flex items-center justify-between text-sm text-neutral-500">
                                    <span>{asset.format} • {asset.size}</span>
                                    <Download className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Media Contact */}
            <section className="py-20 bg-white border-t border-neutral-100">
                <div className="container-custom">
                    <div className="max-w-2xl mx-auto text-center">
                        <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-6">Media Inquiries</h2>
                        <p className="text-lg text-neutral-600 mb-8">
                            For press inquiries, interview requests, or additional information, please contact our communications team.
                        </p>
                        <Link href="mailto:press@twinecapital.com" className="inline-flex items-center gap-3 text-xl font-bold text-brand-600 hover:text-brand-700">
                            <Mail className="h-6 w-6" />
                            press@twinecapital.com
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
