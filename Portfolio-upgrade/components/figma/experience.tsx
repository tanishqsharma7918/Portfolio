"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"
import { Plus } from "lucide-react"
import { experience } from "@/lib/content"
import { FigmaHeading } from "@/components/figma/heading"
import { Reveal } from "@/components/ui/reveal"
import { CompanyLink } from "@/components/ui/company-link"

const GLIDE = [0.16, 1, 0.3, 1] as const

/** One soft card per role. The current role is mint and starts open; the
 *  rest open on demand and stay open until closed. */
export function FigmaExperience() {
    const [open, setOpen] = useState<number[]>(() =>
        experience.map((job, i) => (job.current ? i : -1)).filter((i) => i >= 0)
    )
    const toggle = (i: number) =>
        setOpen((prev) => (prev.includes(i) ? prev.filter((v) => v !== i) : [...prev, i]))

    return (
        <section id="experience" className="mx-auto max-w-[1280px] scroll-mt-20 px-4 py-16 md:px-8 md:py-24">
            <FigmaHeading
                eyebrow="Experience"
                lines={["Where the work", "actually happened"]}
                lead="Five roles, most recent first. Open any one for what the work actually involved."
            />

            <div className="flex flex-col gap-3">
                {experience.map((job, i) => {
                    const isOpen = open.includes(i)
                    return (
                        <Reveal key={`${job.company}-${i}`} delay={i * 0.05}>
                            <div className={`rounded-[24px] ${job.current ? "bg-mint" : "bg-[#f7f7f5]"}`}>
                                {/* The whole header toggles the card; the title is the one
                                    real button (so it is focusable) and the company can be a link. */}
                                <div
                                    onClick={() => toggle(i)}
                                    className="flex w-full cursor-pointer items-start justify-between gap-6 p-6 text-left md:p-8"
                                >
                                    <div className="min-w-0">
                                        <h3 className="text-[clamp(1.375rem,2.2vw,1.75rem)] font-[700] leading-tight">
                                            <button type="button" aria-expanded={isOpen} className="text-left">
                                                {job.role}
                                            </button>
                                        </h3>
                                        <p className="f-eyebrow mt-3 !normal-case !tracking-normal text-base">
                                            <CompanyLink company={job.company} url={job.url} /> · {job.location}
                                            {job.current ? (
                                                <span className="ml-3 inline-flex items-center gap-2 rounded-full bg-black px-2.5 py-0.5 text-xs text-white">
                                                    Current
                                                </span>
                                            ) : null}
                                        </p>
                                    </div>
                                    <div className="flex shrink-0 items-center gap-4">
                                        <span className="f-eyebrow hidden whitespace-nowrap md:block">{job.period}</span>
                                        <span
                                            className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-500 ease-glide ${
                                                isOpen ? "rotate-45 bg-black text-white" : "bg-white text-black"
                                            }`}
                                        >
                                            <Plus className="h-4 w-4" />
                                        </span>
                                    </div>
                                </div>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            key="body"
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.7, ease: GLIDE }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-6 pb-8 md:px-8">
                                                <p className="f-eyebrow mb-5 md:hidden">{job.period}</p>
                                                <ul className="flex max-w-4xl flex-col gap-3">
                                                    {job.points.map((point, j) => (
                                                        <li key={j} className="flex gap-4 text-lg font-[330] leading-snug">
                                                            <span className="f-eyebrow w-6 shrink-0 pt-1.5">
                                                                {String(j + 1).padStart(2, "0")}
                                                            </span>
                                                            {point}
                                                        </li>
                                                    ))}
                                                </ul>
                                                <div className="mt-6 flex flex-wrap gap-2">
                                                    {job.tags.map((tag) => (
                                                        <span key={tag} className="f-chip">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </Reveal>
                    )
                })}
            </div>
        </section>
    )
}
