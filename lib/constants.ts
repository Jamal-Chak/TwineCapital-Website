import {
  Calculator,
  Users,
  BookOpen,
  Linkedin,
  Facebook,
  Instagram,
} from 'lucide-react'

export const HEADER_NAVIGATION = [
  { name: 'Features', href: '/features', icon: Calculator },
  { name: 'Solutions', href: '/solutions', icon: Users },
  { name: 'Integrations', href: '/integrations', icon: Calculator },
  { name: 'Pricing', href: '/pricing', icon: Users },
  { name: 'Security', href: '/security', icon: BookOpen },
  { name: 'Investor Relations', href: '/investors-relations', icon: Users },
  { name: 'About', href: '/about', icon: BookOpen },
]

export const FOOTER_NAVIGATION = {
  product: [
    { name: 'Features', href: '/features' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Security', href: '/security' },
    { name: 'Integrations', href: '/integrations' },
  ],
  company: [
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Careers', href: '/careers' },
    { name: 'Press', href: '/press' },
  ],
  support: [
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact', href: '/contact' },
    { name: 'API Documentation', href: '/docs' },
    { name: 'System Status', href: '/status' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
    { name: 'GDPR', href: '/gdpr' },
  ],
  social: [
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/109420290/',
      icon: Linkedin,
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/profile.php?id=61577133482121&mibextid=ZbWKwL',
      icon: Facebook,
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/twinecapital_hub?igsh=aDAzZHQyaTgyZGFz&utm_source=qr',
      icon: Instagram,
    },
  ],
}

export const CONTACT_INFO = {
  email: 'twineenginehub@yahoo.com',
  phone: '+27 81 613 1222',
  address: '57 Railway Ave, Kleinfontein 67-Ir, Benoni, 1500',
}
