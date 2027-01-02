'use client'

import { useState } from 'react'
import Header from '@/components/header/Header'
import Footer from '@/components/footer/footer'
import { whatsappLink } from '@/lib/pricing'
import { trackEvent } from '@/lib/analytics'

const COUNTRY_CODES = [
    { code: '+91', label: 'IND', flag: '🇮🇳' },
    { code: '+971', label: 'UAE', flag: '🇦🇪' },
    { code: '+1', label: 'USA', flag: '🇺🇸' },
    { code: '+44', label: 'UK', flag: '🇬🇧' },
    { code: '+966', label: 'KSA', flag: '🇸🇦' },
    { code: '+974', label: 'QAT', flag: '🇶🇦' },
    { code: '+965', label: 'KWT', flag: '🇰🇼' },
    { code: '+973', label: 'BHR', flag: '🇧🇭' },
]

const SERVICES = [
    'Virtual Appointment',
    'In-store Appointment'
]

const CONTACT_METHODS = ['Email', 'WhatsApp', 'Phone Call']

// TODO: Replace with actual FormsPress endpoint once credentials are provided
const FORMSPRESS_ENDPOINT = "https://formspree.io/f/xaqrbrjw"

export default function ContactUsPage() {
    const [subject, setSubject] = useState<'enquire' | 'appointment'>('enquire')
    const [countryCode, setCountryCode] = useState('+91')
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setStatus('submitting')

        const form = e.currentTarget
        const data = new FormData(form)
        const payload = {
            fullName: data.get('fullName'),
            // Optional: left out when empty, so the form service doesn't reject a blank address.
            email: data.get('email') || undefined,
            phone: `${countryCode}${data.get('phone')}`,
            subject,
            service: data.get('service') ?? undefined,
            contactMethod: data.get('contactMethod'),
            message: data.get('message'),
        }

        try {
            const res = await fetch(FORMSPRESS_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            })
            if (!res.ok) throw new Error('Submission failed')
            setStatus('success')
            trackEvent('generate_lead', { lead_source: 'contact_form', enquiry_type: subject })
            form.reset()
            setSubject('enquire')
        } catch {
            setStatus('error')
        }
    }

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Header />

            {/* Hero */}
            <div className="relative pt-32 pb-16 px-6 text-center border-b border-primary/15">
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
                <p className="text-primary text-xs tracking-[0.4em] uppercase mb-4">Reach Out</p>
                <h1 className="text-3xl md:text-4xl font-light tracking-widest uppercase text-foreground">
                    Contact Us
                </h1>
                <p className="mt-5 text-sm text-white/50 font-light max-w-xl mx-auto leading-relaxed">
                    Whether you are planning your bridal trousseau or simply wish to learn more, we would love to hear from you.
                </p>
            </div>

            {/* Form + Info grid */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-0 border border-primary/15">

                    {/* Form */}
                    <div className="p-6 sm:p-10 md:p-14">
                        <form onSubmit={handleSubmit} className="space-y-8">

                            {/* Full Name */}
                            <div className="space-y-2">
                                <label className="block text-[10px] tracking-[0.35em] uppercase text-primary">
                                    Full Name
                                </label>
                                <input
                                    name="fullName"
                                    type="text"
                                    required
                                    placeholder="Enter your full name"
                                    className="w-full bg-transparent border border-primary/20 px-4 py-3.5 text-sm font-light text-foreground placeholder:text-white/25 focus:outline-none focus:border-primary/60 transition-colors"
                                />
                            </div>

                            {/* Email */}
                            <div className="space-y-2">
                                <label className="block text-[10px] tracking-[0.35em] uppercase text-primary">
                                    Email ID (optional)
                                </label>
                                <input
                                    name="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full bg-transparent border border-primary/20 px-4 py-3.5 text-sm font-light text-foreground placeholder:text-white/25 focus:outline-none focus:border-primary/60 transition-colors"
                                />
                            </div>

                            {/* Mobile */}
                            <div className="space-y-2">
                                <label className="block text-[10px] tracking-[0.35em] uppercase text-primary">
                                    Mobile Number
                                </label>
                                <div className="flex border border-primary/20 focus-within:border-primary/60 transition-colors">
                                    <select
                                        value={countryCode}
                                        onChange={(e) => setCountryCode(e.target.value)}
                                        className="min-w-[110px] bg-primary/5 border-r border-primary/20 px-3 py-3.5 text-sm font-light text-white/70 focus:outline-none appearance-none cursor-pointer pr-6"
                                    >
                                        {COUNTRY_CODES.map((c) => (
                                            <option key={c.code} value={c.code} className="bg-background">
                                                {c.flag} {c.label} {c.code}
                                            </option>
                                        ))}
                                    </select>
                                    <input
                                        name="phone"
                                        type="tel"
                                        required
                                        placeholder="Enter your number"
                                        className="flex-1 bg-transparent px-4 py-3.5 text-sm font-light text-foreground placeholder:text-white/25 focus:outline-none"
                                    />
                                </div>
                            </div>

                            {/* Subject */}
                            <div className="space-y-3">
                                <label className="block text-[10px] tracking-[0.35em] uppercase text-primary">
                                    Subject
                                </label>
                                <div className="flex flex-wrap gap-x-8 gap-y-3">
                                    {([
                                        { value: 'enquire', label: 'Enquire' },
                                        { value: 'appointment', label: 'Book an Appointment' },
                                    ] as const).map((opt) => (
                                        <label key={opt.value} className="flex items-center gap-3 cursor-pointer group">
                                            <span
                                                onClick={() => setSubject(opt.value)}
                                                className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${subject === opt.value
                                                        ? 'border-primary'
                                                        : 'border-white/30 group-hover:border-primary/50'
                                                    }`}
                                            >
                                                {subject === opt.value && (
                                                    <span className="w-2 h-2 rounded-full bg-primary block" />
                                                )}
                                            </span>
                                            <span
                                                onClick={() => setSubject(opt.value)}
                                                className={`text-sm font-light transition-colors ${subject === opt.value ? 'text-foreground' : 'text-white/50'
                                                    }`}
                                            >
                                                {opt.label}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Select Service: only needed for an appointment */}
                            {subject === 'appointment' && (
                            <div className="space-y-2">
                                <label className="block text-[10px] tracking-[0.35em] uppercase text-primary">
                                    Select Service
                                </label>
                                <select
                                    name="service"
                                    required
                                    defaultValue=""
                                    className="w-full bg-transparent border border-primary/20 px-4 py-3.5 text-sm font-light text-white/70 focus:outline-none focus:border-primary/60 transition-colors appearance-none cursor-pointer"
                                >
                                    <option value="" disabled className="bg-background text-white/30">
                                        Select Service
                                    </option>
                                    {SERVICES.map((s) => (
                                        <option key={s} value={s} className="bg-background text-foreground">
                                            {s}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            )}

                            {/* Preferred Contact Method */}
                            <div className="space-y-2">
                                <label className="block text-[10px] tracking-[0.35em] uppercase text-primary">
                                    Preferred Contact Method
                                </label>
                                <select
                                    name="contactMethod"
                                    defaultValue="WhatsApp"
                                    className="w-full bg-transparent border border-primary/20 px-4 py-3.5 text-sm font-light text-white/70 focus:outline-none focus:border-primary/60 transition-colors appearance-none cursor-pointer"
                                >
                                    {CONTACT_METHODS.map((m) => (
                                        <option key={m} value={m} className="bg-background text-foreground">
                                            {m}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Message */}
                            <div className="space-y-2">
                                <label className="block text-[10px] tracking-[0.35em] uppercase text-primary">
                                    Message
                                </label>
                                <textarea
                                    name="message"
                                    rows={5}
                                    placeholder="Write your message"
                                    className="w-full bg-transparent border border-primary/20 px-4 py-3.5 text-sm font-light text-foreground placeholder:text-white/25 focus:outline-none focus:border-primary/60 transition-colors resize-none"
                                />
                            </div>

                            {/* Status */}
                            {status === 'success' && (
                                <p className="text-primary text-xs tracking-[0.2em] uppercase">
                                    Your message has been sent. We will be in touch shortly.
                                </p>
                            )}
                            {status === 'error' && (
                                <p className="text-red-400 text-xs tracking-[0.2em] uppercase">
                                    Something went wrong. Please try again or email us directly.
                                </p>
                            )}

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={status === 'submitting'}
                                className="w-full bg-primary text-primary-foreground py-4 text-xs tracking-[0.4em] uppercase hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {status === 'submitting' ? 'Sending…' : 'Submit'}
                            </button>

                        </form>
                    </div>

                    {/* Info Panel */}
                    <div className="border-t border-primary/15 lg:border-t-0 lg:border-l lg:border-primary/15 p-6 sm:p-10 md:p-14 flex flex-col justify-between gap-10 md:gap-14">

                        <div className="space-y-10">
                            <div className="space-y-4">
                                <p className="text-[10px] tracking-[0.4em] uppercase text-primary">Studio</p>
                                <p className="text-sm font-light text-white/70 leading-relaxed">
                                    Second Floor, Ramnath House, 4, Sri Aurobindo Marg, Qila Rai Pithora, New Delhi, Delhi 110030
                                </p>
                            </div>

                            <div className="w-full border-t border-primary/15" />

                            <div className="space-y-4">
                                <p className="text-[10px] tracking-[0.4em] uppercase text-primary">Email</p>
                                <div className="flex flex-col gap-1">
                                  <a
                                      href="mailto:info@borahoneys.in"
                                      className="text-sm font-light text-white/70 hover:text-primary transition-colors"
                                  >
                                      info@borahoneys.in
                                  </a>
                                  <a
                                      href="mailto:honeynanda@borahoneys.in"
                                      className="text-sm font-light text-white/70 hover:text-primary transition-colors"
                                  >
                                      honeynanda@borahoneys.in
                                  </a>
                                </div>
                            </div>

                            <div className="w-full border-t border-primary/15" />

                            <div className="space-y-4">
                                <p className="text-[10px] tracking-[0.4em] uppercase text-primary">WhatsApp</p>
                                <a
                                    href={whatsappLink("Hi, I'd like to know more about BORA HONEY'S couture.")}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm font-light text-white/70 hover:text-primary transition-colors"
                                >
                                    +91 9138881112
                                </a>
                            </div>

                            <div className="w-full border-t border-primary/15" />

                            <div className="space-y-4">
                                <p className="text-[10px] tracking-[0.4em] uppercase text-primary">Hours</p>
                                <p className="text-sm font-light text-white/70 leading-relaxed">
                                    Monday to Sunday<br />
                                    11:00 AM to 8:00 PM IST
                                </p>
                            </div>
                        </div>

                        <p className="text-[11px] font-light text-white/30 leading-relaxed tracking-wide">
                            Appointments are recommended for bridal consultations. We respond to all enquiries within 24 hours.
                        </p>

                    </div>

                </div>
            </div>

            <Footer />
        </div>
    )
}
