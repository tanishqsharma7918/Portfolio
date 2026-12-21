"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"
import { testimonials } from "@/lib/content"
import { SectionHeading } from "@/components/ui/section-heading"
import { Reveal } from "@/components/ui/reveal"

const GLIDE = [0.16, 1, 0.3, 1] as const

/**
 * Two articles side by side, hairline-framed. Each leads with the sentence
 * that carries it, set large in the serif; the full recommendation is one
 * link away.
 */
export function Praise() {
    return (
        <section id="praise" className="shell scroll-mt-24 py-24 md:py-[7.5rem]">
            <SectionHeading
                eyebrow="What people say"
                index="06"
                lines={["Words from people", "I worked alongside"]}
            />

            <div className="praise-grid mt-20 grid gap-px border border-fg/15 bg-fg/15 md:mt-28 md:grid-cols-2">
                {testimonials.map((t, i) => (
                    <Reveal key={t.name} delay={i * 0.1} y={30} className="praise-card bg-bg">
                        <Card testimonial={t} />
                    </Reveal>
                ))}
            </div>
        </section>
    )
}

function Card({ testimonial }: { testimonial: (typeof testimonials)[number] }) {
    const [expanded, setExpanded] = useState(false)

    return (
        <article className="flex h-full flex-col p-7 md:p-12">
            <span className="eyebrow">{testimonial.initials} / Recommendation</span>

            <p className="mt-8 text-pretty text-[1.5rem] leading-[1.4] text-fg md:text-[1.75rem]">
                &ldquo;{testimonial.pull}&rdquo;
            </p>

            <AnimatePresence initial={false}>
                {expanded && (
                    <motion.div
                        key="full"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.8, ease: GLIDE }}
                        className="overflow-hidden"
                    >
                        <div className="flex flex-col gap-4 pt-7">
                            {testimonial.body.map((para, i) => (
                                <p key={i} className="text-pretty text-base leading-relaxed text-muted">
                                    {para}
                                </p>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                className="eyebrow link-underline mt-8 inline-flex min-h-[44px] w-fit items-center !text-accent"
            >
                {expanded ? "Show less" : "Read the full recommendation"}
            </button>

            <div className="mt-auto border-t border-fg/15 pt-6">
                <div className="font-display text-lg uppercase tracking-[0.1em] text-fg">
                    {testimonial.name}
                </div>
                <div className="eyebrow mt-2 leading-relaxed">{testimonial.role}</div>
            </div>
        </article>
    )
}
