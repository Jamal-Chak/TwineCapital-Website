'use server'

import { z } from 'zod'

const contactSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    company: z.string().optional(),
    phone: z.string().optional(),
    interest: z.string(),
    message: z.string().min(10, 'Message must be at least 10 characters'),
})

export type ContactState = {
    success?: boolean
    errors?: {
        name?: string[]
        email?: string[]
        company?: string[]
        phone?: string[]
        interest?: string[]
        message?: string[]
    }
    message?: string
}

export async function submitContactForm(prevState: ContactState, formData: FormData): Promise<ContactState> {
    const validatedFields = contactSchema.safeParse({
        name: formData.get('name'),
        email: formData.get('email'),
        company: formData.get('company'),
        phone: formData.get('phone'),
        interest: formData.get('interest'),
        message: formData.get('message'),
    })

    if (!validatedFields.success) {
        return {
            success: false,
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Please check the form for errors.',
        }
    }

    const resendApiKey = process.env.RESEND_API_KEY

    // If no API key, fallback to simulation (so app doesn't crash for user without keys)
    if (!resendApiKey || resendApiKey.startsWith('re_123')) {
        console.log('--- Contact Form Submission (Simulation) ---')
        console.log('Name:', validatedFields.data.name)
        console.log('Email:', validatedFields.data.email)
        console.log('Message:', validatedFields.data.message)
        console.log('------------------------------------------')

        await new Promise((resolve) => setTimeout(resolve, 1000))

        return {
            success: true,
            message: 'Thank you! We have received your message (Simulated).',
        }
    }

    try {
        const { Resend } = await import('resend')
        const resend = new Resend(resendApiKey)

        await resend.emails.send({
            from: 'TwineCapital Contact <onboarding@resend.dev>', // Default Resend testing domain
            to: 'twineenginehub@yahoo.com', // User's email
            subject: `New Contact Form: ${validatedFields.data.interest}`,
            html: `
                <h2>New Contact Form Submission</h2>
                <p><strong>Name:</strong> ${validatedFields.data.name}</p>
                <p><strong>Email:</strong> ${validatedFields.data.email}</p>
                <p><strong>Company:</strong> ${validatedFields.data.company || 'N/A'}</p>
                <p><strong>Phone:</strong> ${validatedFields.data.phone || 'N/A'}</p>
                <p><strong>Interest:</strong> ${validatedFields.data.interest}</p>
                <p><strong>Message:</strong></p>
                <p>${validatedFields.data.message}</p>
            `
        })

        return {
            success: true,
            message: 'Thank you! We have received your message.',
        }
    } catch (error) {
        console.error('Resend Error:', error)
        return {
            success: false,
            message: 'Failed to send message. Please try again later.',
        }
    }
}
