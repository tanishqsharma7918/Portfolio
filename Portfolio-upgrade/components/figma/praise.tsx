"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"
import { testimonials } from "@/lib/content"
import { FigmaHeading } from "@/components/figma/heading"
import { Reveal } from "@/components/ui/reveal"

const GLIDE = [0.16, 1, 0.3, 1] as const
const TONES = ["bg-pink", "bg-mint"]

export function FigmaPraise() {
    return (
        <section id="praise" className="mx-auto max-w-[1280px] scroll-mt-20 px-4 py-16 md:px-8 md:py-24">
            <FigmaHeading eyebrow="What people say" lines={["Words from people", "I worked alongside"]} />

            <div className="grid gap-4 md:grid-cols-2">
                {testimonials.map((t, i) => (
                    <Reveal key={t.name} delay={i * 0.1} y={40}>
                        <Card testimonial={t} tone={TONES[i % TONES.length]} />
                    </Reveal>
                ))}
            </div>
        </section>
    )
}

function Card({
    testimonial,
    tone,
}: {
    testimonial: (typeof testimonials)[number]
    tone: string
}) {
    const [expanded, setExpanded] = useState(false)

    return (
        <article className={`flex h-full flex-col rounded-[24px] p-7 md:p-10 ${tone}`}>
            <p className="f-sub">&ldquo;{testimonial.pull}&rdquo;</p>

            <AnimatePresence initial={false}>
                {expanded && (
                    <motion.div
                        key="full"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.7, ease: GLIDE }}
                        className="overflow-hidden"
                    >
                        <div className="flex flex-col gap-4 pt-6">
                            {testimonial.body.map((para, i) => (
                                <p key={i} className="text-base font-[330] leading-snug">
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
                className="mt-6 w-fit text-lg font-[480] underline underline-offset-4"
            >
                {expanded ? "Show less" : "Read the full recommendation"}
            </button>

            <div className="mt-auto pt-10">
                <p className="text-xl font-[700] leading-snug">{testimonial.name}</p>
                <p className="f-eyebrow mt-2 !normal-case !tracking-normal text-base">{testimonial.role}</p>
            </div>
        </article>
    )
}
