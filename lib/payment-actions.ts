'use server'

import { z } from 'zod'

const paymentSchema = z.object({
    name: z.string().min(2, 'Name is required'),
    email: z.string().email('Invalid email address'),
    plan: z.string(),
    amount: z.string(),
})

export type PaymentState = {
    success?: boolean
    error?: string
    paymentUrl?: string
}

export async function initiatePayment(prevState: PaymentState, formData: FormData): Promise<PaymentState> {
    const validatedFields = paymentSchema.safeParse({
        name: formData.get('name'),
        email: formData.get('email'),
        plan: formData.get('plan'),
        amount: formData.get('amount'),
    })

    if (!validatedFields.success) {
        return {
            success: false,
            error: 'Please check your details and try again.',
        }
    }

    // PayFast Configuration
    const merchantId = process.env.PAYFAST_MERCHANT_ID
    const merchantKey = process.env.PAYFAST_MERCHANT_KEY
    const isSandbox = process.env.PAYFAST_SANDBOX === 'true'

    // Fallback to simulation if no keys are present
    if (!merchantId || !merchantKey || merchantId === '10000100') {
        // Simulate payment processing delay
        await new Promise((resolve) => setTimeout(resolve, 1500))

        return {
            success: true,
            // In simulation, we don't redirect to PayFast, we just say "success" 
            // and the modal handles the success state directly.
            paymentUrl: undefined
        }
    }

    const baseUrl = isSandbox ? 'https://sandbox.payfast.co.za' : 'https://www.payfast.co.za'

    // Construct return and cancel URLs (assuming localhost for now, needs production URL later)
    // In production, these should be environment variables or constructed from headers
    const returnUrl = 'http://localhost:3000/payment-success'
    const cancelUrl = 'http://localhost:3000/pricing'
    const notifyUrl = 'http://localhost:3000/api/payment/notify'

    // Clean amount string (remove 'R' and spaces)
    const amountStr = validatedFields.data.amount.replace(/[^0-9.]/g, '')

    // Construct payment data
    const paymentData = new URLSearchParams({
        merchant_id: merchantId || '',
        merchant_key: merchantKey || '',
        return_url: returnUrl,
        cancel_url: cancelUrl,
        notify_url: notifyUrl,
        name_first: validatedFields.data.name,
        email_address: validatedFields.data.email,
        m_payment_id: `ORDER-${Date.now()}`, // Unique ID
        amount: amountStr,
        item_name: `${validatedFields.data.plan} Plan Pre-order`,
    })

    // In a real implementation with signature, we would generate it here.
    // For simple redirection, we can send the user to the PayFast engine.

    // Since we are using a modal, we can't redirect directly from server action in the same way 
    // without a client-side redirect. We'll return the URL.

    const paymentUrl = `${baseUrl}/eng/process?${paymentData.toString()}`

    return {
        success: true,
        paymentUrl: paymentUrl,
    }
}
