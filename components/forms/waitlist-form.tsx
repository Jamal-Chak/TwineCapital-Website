'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle, Loader2 } from 'lucide-react'

export default function WaitlistForm({
    variant = 'default',
    className = ''
}: {
    variant?: 'default' | 'minimal',
    className?: string
}) {
    const [email, setEmail] = useState('')
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
    const [errorMessage, setErrorMessage] = useState('')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!email) return

        setStatus('loading')

        // Simulate API call
        try {
            await new Promise(resolve => setTimeout(resolve, 1500))
            setStatus('success')
            setEmail('')
        } catch (error) {
            setStatus('error')
            setErrorMessage('Something went wrong. Please try again.')
        }
    }

    if (status === 'success') {
        return (
            <div className={`bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3 ${className}`}>
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                    <h3 className="font-medium text-green-900">You're on the list!</h3>
                    <p className="text-sm text-green-700 mt-1">
                        Thanks for joining. We'll notify you as soon as we launch.
                    </p>
                    <button
                        onClick={() => setStatus('idle')}
                        className="text-sm text-green-700 font-medium hover:text-green-800 mt-2 underline"
                    >
                        Add another email
                    </button>
                </div>
            </div>
        )
    }

    return (
        <form onSubmit={handleSubmit} className={`relative ${className}`}>
            <div className={`flex flex-col sm:flex-row gap-3 ${variant === 'minimal' ? 'max-w-md' : ''}`}>
                <div className="flex-grow">
                    <label htmlFor="waitlist-email" className="sr-only">Email address</label>
                    <input
                        type="email"
                        id="waitlist-email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        required
                        className="block w-full rounded-lg border-neutral-300 px-4 py-3 text-neutral-900 placeholder-neutral-500 focus:border-brand-500 focus:ring-brand-500 shadow-sm"
                    />
                </div>
                <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="inline-flex items-center justify-center rounded-lg border border-transparent bg-brand-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 whitespace-nowrap"
                >
                    {status === 'loading' ? (
                        <>
                            <Loader2 className="h-5 w-5 animate-spin mr-2" />
                            Joining...
                        </>
                    ) : (
                        <>
                            Join Waitlist
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </>
                    )}
                </button>
            </div>
            {status === 'error' && (
                <p className="mt-2 text-sm text-red-600">{errorMessage}</p>
            )}
            <p className="mt-3 text-sm text-neutral-500">
                Join 2,000+ others waiting for launch. No spam, ever.
            </p>
        </form>
    )
}
