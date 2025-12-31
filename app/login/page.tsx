import type { Metadata } from 'next'
import LoginContent from '@/components/pages/login-content'

export const metadata: Metadata = {
  title: 'Login - TwineCapital Accounting Software',
  description: 'Access your TwineCapital account to manage your business finances, invoicing, and reporting.',
  keywords: 'login, TwineCapital account, accounting dashboard, financial management',
}

export default function LoginPage() {
  return <LoginContent />
}
