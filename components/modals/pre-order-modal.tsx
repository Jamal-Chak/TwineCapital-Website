'use client'

import { useState, useEffect } from 'react'
import { X, CheckCircle, Shield, CreditCard, Loader2, Lock } from 'lucide-react'
import { initiatePayment } from '@/lib/payment-actions'

interface PreOrderModalProps {
    isOpen: boolean
    onClose: () => void
    planName: string
    price: string
}

export default function PreOrderModal({ isOpen, onClose, planName, price }: PreOrderModalProps) {
    const [step, setStep] = useState<'details' | 'processing' | 'success'>('details')
    const [error, setError] = useState('')

    // Reset state when modal opens
    useEffect(() => {
        if (isOpen) {
            setStep('details')
            setError('')
        }
    }, [isOpen])

    if (!isOpen) return null

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setStep('processing')
        setError('')

        const formData = new FormData(e.currentTarget)

        try {
            const result = await initiatePayment({ success: false }, formData)

            if (result.success) {
                setStep('success')
            } else {
                setStep('details')
                setError(result.error || 'Something went wrong. Please try again.')
            }
        } catch (err) {
            setStep('details')
            setError('An unexpected error occurred.')
        }
    }

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            {/* Backdrop */}
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                <div
                    className="fixed inset-0 bg-neutral-900/75 transition-opacity backdrop-blur-sm"
                    aria-hidden="true"
                    onClick={onClose}
                ></div>

                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
                    {/* Close Button */}
                    <div className="absolute top-4 right-4 z-10">
                        <button
                            type="button"
                            className="bg-white/80 rounded-full p-2 text-neutral-400 hover:text-neutral-500 hover:bg-neutral-100 focus:outline-none transition-colors"
                            onClick={onClose}
                        >
                            <span className="sr-only">Close</span>
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {step === 'details' && (
                        <div className="bg-white px-4 pt-5 pb-4 sm:p-8">
                            <div className="text-center sm:text-left mb-6">
                                <h3 className="text-2xl font-bold text-neutral-900 font-heading" id="modal-title">
                                    Secure Your Spot
                                </h3>
                                <p className="text-neutral-500 mt-2">
                                    Pre-order the <span className="font-semibold text-brand-600">{planName}</span> plan today.
                                </p>
                            </div>

                            <div className="bg-brand-50 rounded-xl p-4 border border-brand-100 mb-6">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="font-semibold text-brand-900">{planName} Plan</span>
                                    <span className="font-bold text-2xl text-brand-700">{price}</span>
                                </div>
                                <div className="text-sm text-brand-600 flex items-center gap-1">
                                    <CheckCircle className="h-3 w-3" />
                                    <span>Locked-in early bird pricing</span>
                                </div>
                            </div>

                            {error && (
                                <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <input type="hidden" name="plan" value={planName} />
                                <input type="hidden" name="amount" value={price} />

                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        id="name"
                                        required
                                        className="w-full rounded-lg border-neutral-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 py-3"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        required
                                        className="w-full rounded-lg border-neutral-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 py-3"
                                        placeholder="john@company.com"
                                    />
                                </div>

                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        className="w-full btn-primary py-4 text-lg font-semibold shadow-lg shadow-brand-500/20 flex items-center justify-center gap-2"
                                    >
                                        <Lock className="h-4 w-4" />
                                        Pay & Reserve Now
                                    </button>
                                </div>
                            </form>

                            <div className="mt-6 flex items-center justify-center gap-4 text-xs text-neutral-500">
                                <div className="flex items-center gap-1">
                                    <Shield className="h-3 w-3 text-green-500" />
                                    <span>SSL Encrypted</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <CreditCard className="h-3 w-3 text-blue-500" />
                                    <span>Secure Payment</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 'processing' && (
                        <div className="bg-white px-4 pt-5 pb-4 sm:p-8 flex flex-col items-center justify-center min-h-[400px]">
                            <div className="relative">
                                <div className="absolute inset-0 bg-brand-500/20 rounded-full blur-xl animate-pulse"></div>
                                <Loader2 className="h-16 w-16 text-brand-600 animate-spin relative z-10" />
                            </div>
                            <h3 className="text-xl font-bold text-neutral-900 mt-6">Processing Payment...</h3>
                            <p className="text-neutral-500 mt-2 text-center max-w-xs">
                                Please wait while we securely process your reservation. Do not close this window.
                            </p>
                        </div>
                    )}

                    {step === 'success' && (
                        <div className="bg-white px-4 pt-5 pb-4 sm:p-8 text-center">
                            <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6 animate-scale-in">
                                <CheckCircle className="h-10 w-10 text-green-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                                You're In!
                            </h3>
                            <p className="text-neutral-600 mb-8">
                                Thank you for your payment. Your spot for the <span className="font-semibold">{planName}</span> plan has been secured. We've sent a receipt to your email.
                            </p>
                            <button
                                type="button"
                                className="w-full btn-secondary py-3"
                                onClick={onClose}
                            >
                                Done
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
