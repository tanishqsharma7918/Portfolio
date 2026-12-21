"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { ArrowUpRight, Check, Copy } from "lucide-react"
import { profile } from "@/lib/content"
import { MaskLines, Reveal } from "@/components/ui/reveal"
import { DrawLine } from "@/components/ui/draw-line"

const GLIDE = [0.16, 1, 0.3, 1] as const

export function Contact() {
    return (
        <section id="contact" className="shell scroll-mt-24 py-24 md:py-[7.5rem]">
            <DrawLine className="mb-16 md:mb-24" />

            {/* The closing band: a headline, one sentence, one button */}
            <div className="flex flex-col items-center text-center">
                <Reveal>
                    <div className="mb-8 flex items-center gap-4">
                        <span className="eyebrow !text-fg">07</span>
                        <span className="h-px w-10 bg-fg/30" />
                        <span className="eyebrow">Contact</span>
                    </div>
                </Reveal>

                <MaskLines lines={["Let's build something", "worth measuring"]} className="text-display" />

                <Reveal delay={0.18}>
                    <p className="mt-10 max-w-lg text-balance text-xl leading-relaxed text-body">
                        Open to data science, ML engineering and analytics roles — and to
                        conversations that have no agenda yet.
                    </p>
                </Reveal>

                <Reveal delay={0.26}>
                    <a
                        href={`mailto:${profile.email}`}
                        data-cursor-label="Email"
                        className="pill group/mail relative mt-12 inline-flex items-center gap-3 overflow-hidden rounded-full border border-fg px-10 py-5 font-mono text-sm uppercase tracking-[0.18em] text-fg"
                    >
                        <span className="absolute inset-0 translate-y-full bg-fg transition-transform duration-700 ease-glide group-hover/mail:translate-y-0" />
                        <span className="relative z-10 flex items-center gap-3 transition-colors duration-700 group-hover/mail:text-bg">
                            {profile.email}
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-glide group-hover/mail:-translate-y-0.5 group-hover/mail:translate-x-0.5" />
                        </span>
                    </a>
                </Reveal>

                <Reveal delay={0.32}>
                    <CopyEmail />
                </Reveal>
            </div>

            <div className="mt-24 grid gap-16 lg:mt-32 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-24">
                <div className="flex flex-col">
                    <Reveal>
                        <div className="border-t border-fg/15 py-6">
                            <span className="eyebrow">Location</span>
                            <p className="mt-3 text-lg text-fg">{profile.location}</p>
                        </div>
                    </Reveal>
                    <Reveal delay={0.06}>
                        <div className="border-t border-fg/15 py-6">
                            <span className="eyebrow">Phone</span>
                            <a
                                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                                className="link-underline mt-3 block w-fit text-lg text-fg"
                            >
                                {profile.phone}
                            </a>
                        </div>
                    </Reveal>
                    <Reveal delay={0.12}>
                        <div className="border-y border-fg/15 py-6">
                            <span className="eyebrow">Elsewhere</span>
                            <div className="mt-3 flex gap-8 text-lg text-fg">
                                <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" className="link-underline">
                                    LinkedIn
                                </a>
                                <a href={profile.github} target="_blank" rel="noreferrer noopener" className="link-underline">
                                    GitHub
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>

                <Reveal y={30}>
                    <ContactForm />
                </Reveal>
            </div>
        </section>
    )
}

/* ------------------------------------------------------------------ */

function CopyEmail() {
    const [copied, setCopied] = useState(false)

    async function copy() {
        try {
            await navigator.clipboard.writeText(profile.email)
            setCopied(true)
            window.setTimeout(() => setCopied(false), 2000)
        } catch {
            // Clipboard can be blocked by permissions — the mailto link is
            // the primary path, so failing quietly is correct here.
        }
    }

    return (
        <button
            onClick={copy}
            className="eyebrow mt-4 inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-fg"
        >
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            {copied ? "Copied" : "Copy address"}
        </button>
    )
}

/**
 * The site is a static export, so there is no server to post to. Rather than
 * fake a submission, the form composes a properly formatted mail draft and
 * hands it to the visitor's own client.
 */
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
        <form onSubmit={onSubmit} className="flex flex-col gap-9">
            <div className="grid gap-9 sm:grid-cols-2">
                <label className="flex flex-col gap-1">
                    <span className="eyebrow">Name</span>
                    <input
                        className="field"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        autoComplete="name"
                    />
                </label>
                <label className="flex flex-col gap-1">
                    <span className="eyebrow">Email</span>
                    <input
                        className="field"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@company.com"
                        autoComplete="email"
                    />
                </label>
            </div>

            <label className="flex flex-col gap-1">
                <span className="eyebrow">Message</span>
                <textarea
                    className="field min-h-[140px] resize-y"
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
                    className="eyebrow"
                >
                    Add a name, a valid email and a line or two, then this will open your mail app.
                </motion.p>
            ) : null}

            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <button
                    type="submit"
                    className="pill group/send relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-fg px-9 py-4 font-mono text-[0.8125rem] uppercase tracking-[0.18em] text-fg"
                >
                    <span className="absolute inset-0 translate-y-full bg-fg transition-transform duration-700 ease-glide group-hover/send:translate-y-0" />
                    <span className="relative z-10 flex items-center gap-2 transition-colors duration-700 group-hover/send:text-bg">
                        Compose message
                        <ArrowUpRight className="h-4 w-4" />
                    </span>
                </button>
                <span className="eyebrow">Opens in your own mail client — nothing is stored here.</span>
            </div>
        </form>
    )
}
