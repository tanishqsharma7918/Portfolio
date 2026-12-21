"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { ArrowRight, Check, Copy } from "lucide-react"
import { profile } from "@/lib/content"
import { MaskLines, Reveal } from "@/components/ui/reveal"
import { Stripe } from "@/components/bmw/stripe"

const GLIDE = [0.16, 1, 0.3, 1] as const

/** The closing band: a headline, the address, a form that hands a prepared
 *  message to the visitor's own mail app. */
export function BmwContact() {
    return (
        <section id="contact" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-20 md:px-10 md:py-24">
            <Stripe className="mb-14" />

            <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-7">
                    <Reveal>
                        <p className="m-label text-[#7e7e7e]">Contact</p>
                    </Reveal>
                    <MaskLines
                        lines={["Let's build something", "worth measuring."]}
                        className="m-h1 mt-6 !text-[clamp(2.75rem,6.4vw,5.5rem)]"
                    />
                    <Reveal delay={0.15}>
                        <p className="m-lead mt-8 max-w-lg">
                            Open to data science, ML engineering and analytics roles — and to conversations
                            that have no agenda yet.
                        </p>
                    </Reveal>

                    <Reveal delay={0.25}>
                        <div className="mt-9 flex flex-wrap items-center gap-4">
                            <a href={`mailto:${profile.email}`} className="m-btn m-btn-fill">
                                {profile.email}
                                <ArrowRight className="h-4 w-4" />
                            </a>
                            <CopyEmail />
                        </div>
                    </Reveal>

                    <Reveal delay={0.3}>
                        <dl className="mt-12 grid max-w-xl gap-px bg-[#3c3c3c] sm:grid-cols-2">
                            <div className="bg-black py-5 pr-5">
                                <dt className="m-label text-[#7e7e7e]">Location</dt>
                                <dd className="mt-2 text-lg text-white">{profile.location}</dd>
                            </div>
                            <div className="bg-black py-5 sm:pl-5">
                                <dt className="m-label text-[#7e7e7e]">Phone</dt>
                                <dd className="mt-2 text-lg text-white">
                                    <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
                                </dd>
                            </div>
                            <div className="bg-black py-5 sm:col-span-2">
                                <dt className="m-label text-[#7e7e7e]">Elsewhere</dt>
                                <dd className="mt-2 flex gap-8 text-lg text-white">
                                    <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" className="underline underline-offset-4">
                                        LinkedIn
                                    </a>
                                    <a href={profile.github} target="_blank" rel="noreferrer noopener" className="underline underline-offset-4">
                                        GitHub
                                    </a>
                                </dd>
                            </div>
                        </dl>
                    </Reveal>
                </div>

                <Reveal y={40} className="lg:col-span-5">
                    <ContactForm />
                </Reveal>
            </div>
        </section>
    )
}

function CopyEmail() {
    const [copied, setCopied] = useState(false)

    async function copy() {
        try {
            await navigator.clipboard.writeText(profile.email)
            setCopied(true)
            window.setTimeout(() => setCopied(false), 2000)
        } catch {
            // Clipboard can be blocked — the mailto button is the main path.
        }
    }

    return (
        <button onClick={copy} className="m-btn">
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy address"}
        </button>
    )
}

/** Static export: nothing to post to, so build a mail draft instead. */
function ContactForm() {
    const [form, setForm] = useState({ name: "", email: "", message: "" })
    const [touched, setTouched] = useState(false)

    const valid =
        form.name.trim().length > 1 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) &&
        form.message.trim().length > 4

    function onSubmit(e: React.FormEvent) {
        e.preventDefault()
        setTouched(true)
        if (!valid) return
        const subject = encodeURIComponent(`Portfolio enquiry — ${form.name.trim()}`)
        const body = encodeURIComponent(
            `${form.message.trim()}\n\n—\n${form.name.trim()}\n${form.email.trim()}`
        )
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    }

    return (
        <form onSubmit={onSubmit} className="flex flex-col gap-5 bg-[#1a1a1a] p-6 md:p-10">
            <p className="m-title">Send a note</p>
            <label className="flex flex-col gap-2">
                <span className="m-label text-[#7e7e7e]">Name</span>
                <input
                    className="m-input"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    autoComplete="name"
                />
            </label>
            <label className="flex flex-col gap-2">
                <span className="m-label text-[#7e7e7e]">Email</span>
                <input
                    className="m-input"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    autoComplete="email"
                />
            </label>
            <label className="flex flex-col gap-2">
                <span className="m-label text-[#7e7e7e]">Message</span>
                <textarea
                    className="m-input"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="What are you working on?"
                />
            </label>

            {touched && !valid ? (
                <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: GLIDE }}
                    className="text-base text-white"
                >
                    Add a name, a valid email and a line or two, then this will open your mail app.
                </motion.p>
            ) : null}

            <div className="flex flex-wrap items-center gap-4">
                <button type="submit" className="m-btn m-btn-fill">
                    Compose message
                    <ArrowRight className="h-4 w-4" />
                </button>
                <span className="text-sm text-[#7e7e7e]">Opens in your own mail client — nothing is stored here.</span>
            </div>
        </form>
    )
}
