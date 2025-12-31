'use client'
import { useState } from 'react'
import { Mail, ArrowRight, CheckCircle, Loader2 } from 'lucide-react'

export default function NewsletterSignup() {
    const [email, setEmail] = useState('')
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
    const [message, setMessage] = useState('')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('loading')

        // Simulate API call
        setTimeout(() => {
            setStatus('success')
            setMessage('Thanks for subscribing! Check your inbox for confirmation.')
            setEmail('')
        }, 1500)
    }

    return (
        <div className="bg-brand-900 rounded-2xl p-8 sm:p-12 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-brand-500/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-secondary-500/20 rounded-full blur-3xl"></div>

            <div className="relative z-10 max-w-3xl mx-auto text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 mb-6">
                    <Mail className="h-6 w-6 text-white" />
                </div>

                <h2 className="text-3xl font-bold font-heading text-white mb-4">
                    Stay ahead of the curve
                </h2>
                <p className="text-brand-100 text-lg mb-8 max-w-xl mx-auto">
                    Get the latest fintech insights, accounting tips, and TwineCapital updates delivered straight to your inbox.
                </p>

                {status === 'success' ? (
                    <div className="bg-white/10 border border-white/20 rounded-xl p-6 flex items-center justify-center gap-3 text-white animate-fade-in">
                        <CheckCircle className="h-6 w-6 text-green-400" />
                        <span className="font-medium">{message}</span>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email address"
                            required
                            className="flex-1 px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-brand-200 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                        />
                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="px-8 py-4 rounded-xl bg-white text-brand-900 font-bold hover:bg-brand-50 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-w-[160px]"
                        >
                            {status === 'loading' ? (
                                <Loader2 className="h-5 w-5 animate-spin" />
                            ) : (
                                <>
                                    Subscribe
                                    <ArrowRight className="h-5 w-5" />
                                </>
                            )}
                        </button>
                    </form>
                )}

                <p className="text-brand-300 text-sm mt-6">
                    We care about your data in our <a href="/privacy" className="text-white underline hover:text-brand-100">privacy policy</a>.
                </p>
            </div>
        </div>
    )
}
