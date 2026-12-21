"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"
import { Plus } from "lucide-react"
import { experience } from "@/lib/content"
import { SectionHeading } from "@/components/ui/section-heading"
import { Reveal } from "@/components/ui/reveal"
import { CompanyLink } from "@/components/ui/company-link"

const GLIDE = [0.16, 1, 0.3, 1] as const

/**
 * A careers listing: one row per role, a hairline between them, the title on
 * the left and the dates on the right. A row opens in place; the current role
 * starts open and nothing a reader has opened closes itself.
 */
export function Experience() {
    const [open, setOpen] = useState<number[]>(() =>
        experience.map((job, i) => (job.current ? i : -1)).filter((i) => i >= 0)
    )

    const toggle = (i: number) =>
        setOpen((prev) => (prev.includes(i) ? prev.filter((v) => v !== i) : [...prev, i]))

    return (
        <section id="experience" className="scroll-mt-24 py-24 md:py-[7.5rem]">
            <div className="shell">
                <SectionHeading
                    eyebrow="Experience"
                    index="04"
                    lines={["Where the work", "actually happened"]}
                    lead="Five roles, most recent first. Open any one for what the work actually involved."
                />

                <div className="mt-20 flex flex-col md:mt-28">
                    {experience.map((job, i) => (
                        <Row
                            key={`${job.company}-${i}`}
                            job={job}
                            index={i}
                            isOpen={open.includes(i)}
                            onToggle={() => toggle(i)}
                        />
                    ))}
                    <div className="hairline" />
                </div>
            </div>
        </section>
    )
}

function Row({
    job,
    index,
    isOpen,
    onToggle,
}: {
    job: (typeof experience)[number]
    index: number
    isOpen: boolean
    onToggle: () => void
}) {
    return (
        <Reveal y={22} delay={index * 0.05}>
            <div className="group border-t border-fg/15">
                {/* The whole header toggles the row; the title is the one real
                    button (so it is focusable) and the company can be a link. */}
                <div
                    onClick={onToggle}
                    className="grid w-full cursor-pointer grid-cols-[1fr_auto] items-start gap-6 py-9 text-left md:grid-cols-[1fr_16rem_2.5rem] md:items-center md:gap-10 md:py-11"
                >
                    <div className="min-w-0">
                        <h3 className="text-title transition-[letter-spacing] duration-700 ease-glide group-hover:tracking-[0.09em]">
                            <button type="button" aria-expanded={isOpen} className="text-left">
                                {job.role}
                            </button>
                        </h3>
                        <p className="eyebrow mt-3 !text-fg/80">
                            <CompanyLink company={job.company} url={job.url} />{" "}
                            <span className="mx-1 text-fg/40">/</span> {job.location}
                            {job.current ? (
                                <span className="ml-4 inline-flex items-center gap-2 text-fg">
                                    <span className="h-1 w-1 rounded-full bg-fg" />
                                    Current
                                </span>
                            ) : null}
                        </p>
                    </div>

                    <span className="eyebrow hidden whitespace-nowrap md:block md:text-right">
                        {job.period}
                    </span>

                    <span
                        className={`flex h-10 w-10 items-center justify-center rounded-full border border-fg/40 transition-all duration-500 ease-glide group-hover:border-fg ${
                            isOpen ? "rotate-45 bg-fg text-bg" : ""
                        }`}
                    >
                        <Plus className="h-4 w-4" />
                    </span>
                </div>

                <AnimatePresence initial={false}>
                    {isOpen && (
                        <motion.div
                            key="body"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.8, ease: GLIDE }}
                            className="overflow-hidden"
                        >
                            <div className="grid gap-8 pb-12 md:grid-cols-[1fr_16rem_2.5rem] md:gap-10">
                                <div>
                                    <span className="eyebrow mb-6 block md:hidden">{job.period}</span>
                                    <ul className="flex max-w-3xl flex-col gap-4">
                                        {job.points.map((point, j) => (
                                            <motion.li
                                                key={j}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.15 + j * 0.07, duration: 0.7, ease: GLIDE }}
                                                className="flex gap-5"
                                            >
                                                <span className="eyebrow w-5 shrink-0 pt-1.5">
                                                    {String(j + 1).padStart(2, "0")}
                                                </span>
                                                <span className="text-pretty text-lg leading-relaxed text-body">
                                                    {point}
                                                </span>
                                            </motion.li>
                                        ))}
                                    </ul>
                                    <p className="eyebrow mt-8 leading-loose">{job.tags.join("  /  ")}</p>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </Reveal>
    )
}
