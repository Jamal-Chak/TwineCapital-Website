'use client'

import { CheckCircle, AlertTriangle, XCircle, Activity } from 'lucide-react'

const systems = [
    { name: 'API', status: 'operational' },
    { name: 'Web Dashboard', status: 'operational' },
    { name: 'Mobile App API', status: 'operational' },
    { name: 'Payment Processing', status: 'operational' },
    { name: 'Email Notifications', status: 'operational' },
    { name: 'Database', status: 'operational' },
]

export default function StatusContent() {
    return (
        <div className="flex-1 bg-neutral-50">
            {/* Hero Section */}
            <section className="py-12 bg-white border-b border-neutral-200">
                <div className="container-custom">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-4">
                                <Activity className="h-4 w-4" />
                                <span>All Systems Operational</span>
                            </div>
                            <h1 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-900">
                                System Status
                            </h1>
                            <p className="text-neutral-500 mt-2">
                                Current status of TwineCapital services and APIs.
                            </p>
                        </div>
                        <div className="text-right hidden md:block">
                            <div className="text-sm text-neutral-400">Last updated</div>
                            <div className="text-lg font-medium text-neutral-900">Just now</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Systems Grid */}
            <section className="py-12">
                <div className="container-custom">
                    <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
                        <div className="divide-y divide-neutral-100">
                            {systems.map((system, index) => (
                                <div key={index} className="p-6 flex items-center justify-between hover:bg-neutral-50 transition-colors">
                                    <div className="font-medium text-neutral-900">{system.name}</div>
                                    <div className="flex items-center gap-2">
                                        {system.status === 'operational' ? (
                                            <>
                                                <CheckCircle className="h-5 w-5 text-green-500" />
                                                <span className="text-green-700 font-medium text-sm">Operational</span>
                                            </>
                                        ) : system.status === 'degraded' ? (
                                            <>
                                                <AlertTriangle className="h-5 w-5 text-yellow-500" />
                                                <span className="text-yellow-700 font-medium text-sm">Degraded Performance</span>
                                            </>
                                        ) : (
                                            <>
                                                <XCircle className="h-5 w-5 text-red-500" />
                                                <span className="text-red-700 font-medium text-sm">Outage</span>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-12 text-center">
                        <h3 className="text-lg font-bold text-neutral-900 mb-4">Past Incidents</h3>
                        <div className="max-w-2xl mx-auto bg-white rounded-xl border border-neutral-200 p-8 text-neutral-500">
                            No incidents reported in the last 90 days.
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
