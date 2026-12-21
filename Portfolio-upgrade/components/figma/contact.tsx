"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { ArrowUpRight, Check, Copy } from "lucide-react"
import { profile } from "@/lib/content"
import { MaskLines, Reveal } from "@/components/ui/reveal"

const GLIDE = [0.16, 1, 0.3, 1] as const

/** The closing lime panel: a headline, the address, and a form that hands a
 *  prepared message to the visitor's own mail app. */
export function FigmaContact() {
    return (
        <section id="contact" className="mx-auto max-w-[1280px] scroll-mt-20 px-4 py-16 md:px-8 md:py-24">
            <div className="rounded-[24px] bg-lime p-7 md:rounded-[32px] md:p-14">
                <div className="grid gap-12 lg:grid-cols-12">
                    <div className="lg:col-span-6">
                        <Reveal>
                            <p className="f-eyebrow">Contact</p>
                        </Reveal>
                        <MaskLines
                            lines={["Let's build something", "worth measuring."]}
                            className="f-display mt-4 !text-[clamp(2.5rem,5.2vw,4.5rem)]"
                        />
                        <Reveal delay={0.15}>
                            <p className="f-sub mt-6 max-w-md">
                                Open to data science, ML engineering and analytics roles — and to
                                conversations that have no agenda yet.
                            </p>
                        </Reveal>

                        <Reveal delay={0.25}>
                            <div className="mt-8 flex flex-wrap items-center gap-3">
                                <a href={`mailto:${profile.email}`} className="f-btn">
                                    {profile.email}
                                    <ArrowUpRight className="h-5 w-5" />
                                </a>
                                <CopyEmail />
                            </div>
                        </Reveal>

                        <Reveal delay={0.3}>
                            <dl className="mt-12 grid gap-6 sm:grid-cols-2">
                                <div>
                                    <dt className="f-eyebrow">Location</dt>
                                    <dd className="mt-2 text-lg font-[400]">{profile.location}</dd>
                                </div>
                                <div>
                                    <dt className="f-eyebrow">Phone</dt>
                                    <dd className="mt-2 text-lg font-[400]">
                                        <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
                                    </dd>
                                </div>
                                <div className="sm:col-span-2">
                                    <dt className="f-eyebrow">Elsewhere</dt>
                                    <dd className="mt-2 flex gap-6 text-lg font-[480]">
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

                    <Reveal y={40} className="lg:col-span-6">
                        <ContactForm />
                    </Reveal>
                </div>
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
        <button onClick={copy} className="f-btn-2">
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
        <form onSubmit={onSubmit} className="flex flex-col gap-4 rounded-[24px] bg-white p-6 md:p-8">
            <p className="f-title">Send a note</p>
            <label className="flex flex-col gap-1.5">
                <span className="f-eyebrow">Name</span>
                <input
                    className="f-input"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    autoComplete="name"
                />
            </label>
            <label className="flex flex-col gap-1.5">
                <span className="f-eyebrow">Email</span>
                <input
                    className="f-input"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    autoComplete="email"
                />
            </label>
            <label className="flex flex-col gap-1.5">
                <span className="f-eyebrow">Message</span>
                <textarea
                    className="f-input min-h-[140px] resize-y"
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
                    className="text-base font-[400]"
                >
                    Add a name, a valid email and a line or two, then this will open your mail app.
                </motion.p>
            ) : null}

            <div className="flex flex-wrap items-center gap-4">
                <button type="submit" className="f-btn">
                    Compose message
                    <ArrowUpRight className="h-5 w-5" />
                </button>
                <span className="text-sm font-[330]">Opens in your own mail client — nothing is stored here.</span>
            </div>
        </form>
    )
}
