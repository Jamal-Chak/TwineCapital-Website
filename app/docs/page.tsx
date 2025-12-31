import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Terminal, Shield, Server, Code2 } from 'lucide-react'

export const metadata: Metadata = {
    title: 'API Documentation - TwineCapital',
    description: 'Complete documentation for the TwineCapital API. Integrate our financial solutions directly into your applications.',
}

export default function ApiDocsPage() {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <div className="relative isolate overflow-hidden bg-neutral-900 py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:mx-0">
                        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl font-heading">
                            API Documentation
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-neutral-300">
                            Build the next generation of financial apps with the TwineCapital API.
                            Secure, fast, and easy to integrate.
                        </p>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
                <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">

                    {/* Sidebar Navigation (Sticky) */}
                    <div className="lg:col-span-1">
                        <nav className="sticky top-24 space-y-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-neutral-900">Getting Started</h3>
                                <ul role="list" className="mt-4 space-y-3 border-l border-neutral-200 pl-4">
                                    <li><a href="#introduction" className="text-sm leading-6 text-neutral-600 hover:text-brand-600">Introduction</a></li>
                                    <li><a href="#authentication" className="text-sm leading-6 text-neutral-600 hover:text-brand-600">Authentication</a></li>
                                    <li><a href="#base-url" className="text-sm leading-6 text-neutral-600 hover:text-brand-600">Base URL</a></li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-neutral-900">Endpoints</h3>
                                <ul role="list" className="mt-4 space-y-3 border-l border-neutral-200 pl-4">
                                    <li><a href="#accounts" className="text-sm leading-6 text-neutral-600 hover:text-brand-600">Accounts</a></li>
                                    <li><a href="#transactions" className="text-sm leading-6 text-neutral-600 hover:text-brand-600">Transactions</a></li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-neutral-900">Support</h3>
                                <ul role="list" className="mt-4 space-y-3 border-l border-neutral-200 pl-4">
                                    <li><a href="#errors" className="text-sm leading-6 text-neutral-600 hover:text-brand-600">Errors</a></li>
                                    <li><Link href="/support" className="text-sm leading-6 text-neutral-600 hover:text-brand-600">Help Center</Link></li>
                                </ul>
                            </div>
                        </nav>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-2 lg:pl-8">

                        {/* Introduction */}
                        <section id="introduction" className="mb-16">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 rounded-lg bg-brand-100 text-brand-600">
                                    <Terminal className="h-6 w-6" />
                                </div>
                                <h2 className="text-2xl font-bold tracking-tight text-neutral-900">Introduction</h2>
                            </div>
                            <p className="text-neutral-600 leading-7">
                                Welcome to the TwineCapital API. Our RESTful API allows you to access your financial data programmatically.
                                You can use this API to retrieve account details, transaction history, and integrate our services into your own applications.
                            </p>
                        </section>

                        {/* Authentication */}
                        <section id="authentication" className="mb-16">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 rounded-lg bg-brand-100 text-brand-600">
                                    <Shield className="h-6 w-6" />
                                </div>
                                <h2 className="text-2xl font-bold tracking-tight text-neutral-900">Authentication</h2>
                            </div>
                            <p className="text-neutral-600 leading-7 mb-4">
                                The TwineCapital API uses API keys to authenticate requests. You can view and manage your API keys in the
                                <Link href="/dashboard/settings" className="text-brand-600 hover:text-brand-500 mx-1">Dashboard Settings</Link>.
                            </p>
                            <p className="text-neutral-600 leading-7 mb-4">
                                Your API keys carry many privileges, so be sure to keep them secure! Do not share your secret API keys in publicly
                                accessible areas such as GitHub, client-side code, and so forth.
                            </p>
                            <div className="bg-neutral-900 rounded-xl p-4 overflow-x-auto">
                                <code className="text-sm text-neutral-300">
                                    Authorization: Bearer <span className="text-yellow-400">YOUR_API_KEY</span>
                                </code>
                            </div>
                        </section>

                        {/* Base URL */}
                        <section id="base-url" className="mb-16">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 rounded-lg bg-brand-100 text-brand-600">
                                    <Server className="h-6 w-6" />
                                </div>
                                <h2 className="text-2xl font-bold tracking-tight text-neutral-900">Base URL</h2>
                            </div>
                            <p className="text-neutral-600 leading-7 mb-4">
                                All API requests should be made to the following base URL:
                            </p>
                            <div className="bg-neutral-900 rounded-xl p-4 overflow-x-auto">
                                <code className="text-sm text-green-400">
                                    https://api.twinecapital.com/v1
                                </code>
                            </div>
                        </section>

                        {/* Endpoints */}
                        <section id="endpoints" className="mb-16">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-2 rounded-lg bg-brand-100 text-brand-600">
                                    <Code2 className="h-6 w-6" />
                                </div>
                                <h2 className="text-2xl font-bold tracking-tight text-neutral-900">Endpoints</h2>
                            </div>

                            {/* GET /accounts */}
                            <div id="accounts" className="mb-12 border-b border-neutral-200 pb-12">
                                <h3 className="text-xl font-semibold text-neutral-900 mb-4">List Accounts</h3>
                                <p className="text-neutral-600 mb-4">Returns a list of all accounts associated with your API key.</p>

                                <div className="flex items-center gap-2 mb-4">
                                    <span className="px-2 py-1 rounded-md bg-blue-100 text-blue-700 text-xs font-bold font-mono">GET</span>
                                    <code className="text-sm text-neutral-700 font-mono">/accounts</code>
                                </div>

                                <div className="bg-neutral-900 rounded-xl p-4 overflow-hidden">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-xs text-neutral-500 uppercase tracking-wider">Response</span>
                                        <span className="text-xs text-green-400">200 OK</span>
                                    </div>
                                    <pre className="text-sm text-neutral-300 overflow-x-auto">
                                        {`{
  "data": [
    {
      "id": "acc_123456789",
      "object": "account",
      "name": "Primary Checking",
      "balance": 25000.00,
      "currency": "USD",
      "status": "active"
    }
  ],
  "has_more": false
}`}
                                    </pre>
                                </div>
                            </div>

                            {/* GET /transactions */}
                            <div id="transactions" className="mb-12">
                                <h3 className="text-xl font-semibold text-neutral-900 mb-4">List Transactions</h3>
                                <p className="text-neutral-600 mb-4">Returns a list of transactions for a specific account.</p>

                                <div className="flex items-center gap-2 mb-4">
                                    <span className="px-2 py-1 rounded-md bg-blue-100 text-blue-700 text-xs font-bold font-mono">GET</span>
                                    <code className="text-sm text-neutral-700 font-mono">/transactions</code>
                                </div>

                                <div className="bg-neutral-900 rounded-xl p-4 overflow-hidden">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-xs text-neutral-500 uppercase tracking-wider">Response</span>
                                        <span className="text-xs text-green-400">200 OK</span>
                                    </div>
                                    <pre className="text-sm text-neutral-300 overflow-x-auto">
                                        {`{
  "data": [
    {
      "id": "txn_987654321",
      "object": "transaction",
      "amount": -50.00,
      "currency": "USD",
      "description": "Software Subscription",
      "status": "posted",
      "created": 1678892345
    }
  ],
  "has_more": true
}`}
                                    </pre>
                                </div>
                            </div>
                        </section>

                        {/* Errors */}
                        <section id="errors">
                            <h2 className="text-2xl font-bold tracking-tight text-neutral-900 mb-6">Errors</h2>
                            <p className="text-neutral-600 leading-7 mb-6">
                                TwineCapital uses conventional HTTP response codes to indicate the success or failure of an API request.
                            </p>

                            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
                                <table className="min-w-full divide-y divide-neutral-300">
                                    <thead className="bg-neutral-50">
                                        <tr>
                                            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-neutral-900 sm:pl-6">Code</th>
                                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-neutral-900">Description</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-neutral-200 bg-white">
                                        <tr>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-neutral-900 sm:pl-6">200 - OK</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-neutral-500">Everything worked as expected.</td>
                                        </tr>
                                        <tr>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-neutral-900 sm:pl-6">400 - Bad Request</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-neutral-500">The request was unacceptable, often due to missing parameters.</td>
                                        </tr>
                                        <tr>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-neutral-900 sm:pl-6">401 - Unauthorized</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-neutral-500">No valid API key provided.</td>
                                        </tr>
                                        <tr>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-neutral-900 sm:pl-6">404 - Not Found</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-neutral-500">The requested resource doesn't exist.</td>
                                        </tr>
                                        <tr>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-neutral-900 sm:pl-6">500 - Server Error</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-neutral-500">Something went wrong on TwineCapital's end.</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>

                    </div>
                </div>
            </div>
        </div>
    )
}
