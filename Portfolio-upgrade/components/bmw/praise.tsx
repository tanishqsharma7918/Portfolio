"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"
import { testimonials } from "@/lib/content"
import { BmwHeading } from "@/components/bmw/heading"
import { Reveal } from "@/components/ui/reveal"

const GLIDE = [0.16, 1, 0.3, 1] as const

export function BmwPraise() {
    return (
        <section id="praise" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-20 md:px-10 md:py-24">
            <BmwHeading eyebrow="What people say" lines={["Words from people", "I worked alongside"]} />

            <div className="grid gap-4 md:grid-cols-2">
                {testimonials.map((t, i) => (
                    <Reveal key={t.name} delay={i * 0.1} y={40}>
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
        <article className="group relative flex h-full flex-col bg-[#1a1a1a] p-7 md:p-10">
            <span className="m-stripe absolute inset-x-0 top-0 origin-left scale-x-0 transition-transform duration-700 ease-glide group-hover:scale-x-100" />
            <p className="m-label text-[#7e7e7e]">{testimonial.initials} / Recommendation</p>

            <p className="mt-6 text-[clamp(1.5rem,2.2vw,1.875rem)] font-[500] leading-[1.3] text-white">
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
                        <div className="flex flex-col gap-4 pt-6">
                            {testimonial.body.map((para, i) => (
                                <p key={i} className="text-base leading-snug text-[#bbb]">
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
                className="m-link mt-7 w-fit underline underline-offset-4"
            >
                {expanded ? "Show less" : "Read the full recommendation"}
            </button>

            <div className="mt-auto border-t border-[#3c3c3c] pt-6">
                <p className="m-title !text-xl">{testimonial.name}</p>
                <p className="m-label mt-2 !normal-case !tracking-normal text-[#7e7e7e]">{testimonial.role}</p>
            </div>
        </article>
    )
}
