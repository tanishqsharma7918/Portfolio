"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"
import { Plus } from "lucide-react"
import { experience } from "@/lib/content"
import { BmwHeading } from "@/components/bmw/heading"
import { Reveal } from "@/components/ui/reveal"
import { CompanyLink } from "@/components/ui/company-link"

const GLIDE = [0.16, 1, 0.3, 1] as const

/** A careers listing: one ruled row per role. The current role starts open
 *  and carries the stripe; the rest open on demand and stay open. */
export function BmwExperience() {
    const [open, setOpen] = useState<number[]>(() =>
        experience.map((job, i) => (job.current ? i : -1)).filter((i) => i >= 0)
    )
    const toggle = (i: number) =>
        setOpen((prev) => (prev.includes(i) ? prev.filter((v) => v !== i) : [...prev, i]))

    return (
        <section id="experience" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-20 md:px-10 md:py-24">
            <BmwHeading
                eyebrow="Experience"
                lines={["Where the work", "actually happened"]}
                lead="Five roles, most recent first. Open any one for what the work actually involved."
            />

            <div className="border-b border-[#3c3c3c]">
                {experience.map((job, i) => {
                    const isOpen = open.includes(i)
                    return (
                        <Reveal key={`${job.company}-${i}`} delay={i * 0.05} y={24}>
                            <div className="group relative border-t border-[#3c3c3c]">
                                {job.current ? (
                                    <span className="m-stripe absolute inset-x-0 top-0 -translate-y-1/2" />
                                ) : null}
                                <div
                                    onClick={() => toggle(i)}
                                    className="grid cursor-pointer grid-cols-[1fr_auto] items-start gap-6 py-8 md:grid-cols-[1fr_15rem_3rem] md:items-center md:gap-10 md:py-10"
                                >
                                    <div className="min-w-0">
                                        <h3 className="m-title !text-[clamp(1.375rem,2.4vw,1.875rem)] transition-[letter-spacing] duration-700 ease-glide group-hover:!tracking-[3px]">
                                            <button type="button" aria-expanded={isOpen} className="text-left">
                                                {job.role}
                                            </button>
                                        </h3>
                                        <p className="m-label mt-3 text-[#bbb]">
                                            <CompanyLink company={job.company} url={job.url} />{" "}
                                            <span className="text-[#7e7e7e]">/ {job.location}</span>
                                            {job.current ? <span className="ml-4 text-white">● Current</span> : null}
                                        </p>
                                    </div>
                                    <span className="m-label hidden whitespace-nowrap text-[#7e7e7e] md:block md:text-right">
                                        {job.period}
                                    </span>
                                    <span
                                        aria-hidden="true"
                                        className={`m-circle transition-transform duration-500 ease-glide ${
                                            isOpen ? "rotate-45 !bg-white !text-black" : ""
                                        }`}
                                    >
                                        <Plus className="h-5 w-5" />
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
                                            <div className="pb-10">
                                                <p className="m-label mb-6 text-[#7e7e7e] md:hidden">{job.period}</p>
                                                <ul className="flex max-w-4xl flex-col gap-4">
                                                    {job.points.map((point, j) => (
                                                        <li key={j} className="flex gap-5 text-lg leading-snug text-[#bbb]">
                                                            <span className="m-label w-6 shrink-0 pt-1 text-[#7e7e7e]">
                                                                {String(j + 1).padStart(2, "0")}
                                                            </span>
                                                            {point}
                                                        </li>
                                                    ))}
                                                </ul>
                                                <div className="mt-7 flex flex-wrap gap-2">
                                                    {job.tags.map((tag) => (
                                                        <span key={tag} className="m-chip">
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
