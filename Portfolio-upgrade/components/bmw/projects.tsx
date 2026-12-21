"use client"

import { motion } from "framer-motion"
import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { projects, type Project } from "@/lib/content"
import { CaseStudy } from "@/components/projects"
import { BmwHeading } from "@/components/bmw/heading"

const GLIDE = [0.16, 1, 0.3, 1] as const

/**
 * A model line-up as a rail: cards side by side, snapping into place, with
 * two circular arrows and a counter. Each card is a flat surface with a stripe
 * that draws across its top edge on hover.
 */
export function BmwProjects() {
    const [open, setOpen] = useState<Project | null>(null)
    const rail = useRef<HTMLDivElement | null>(null)
    const [at, setAt] = useState(0)

    const onScroll = useCallback(() => {
        const el = rail.current
        if (!el) return
        const card = el.querySelector("article")
        const step = card ? card.getBoundingClientRect().width + 16 : 1
        setAt(Math.min(projects.length - 1, Math.round(el.scrollLeft / step)))
    }, [])

    useEffect(() => {
        const el = rail.current
        if (!el) return
        el.addEventListener("scroll", onScroll, { passive: true })
        return () => el.removeEventListener("scroll", onScroll)
    }, [onScroll])

    const go = (dir: number) => {
        const el = rail.current
        if (!el) return
        const card = el.querySelector("article")
        const step = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8
        el.scrollBy({ left: dir * step, behavior: "smooth" })
    }

    return (
        <section id="work" className="scroll-mt-20 py-20 md:py-24">
            <div className="mx-auto max-w-[1440px] px-5 md:px-10">
                <BmwHeading
                    eyebrow="Selected work"
                    lines={["Systems that", "earn their keep"]}
                    lead="Six builds where the measurable outcome mattered more than the demo. Open any one for the full case study."
                />
            </div>

            <div
                ref={rail}
                className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-2 md:px-10"
                style={{ scrollPaddingLeft: "max(1.25rem, calc((100vw - 1440px) / 2 + 2.5rem))" }}
            >
                {projects.map((project, i) => (
                    <Card key={project.id} project={project} i={i} onOpen={() => setOpen(project)} />
                ))}
                <span aria-hidden="true" className="w-px shrink-0" />
            </div>

            <div className="mx-auto mt-8 flex max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10">
                <div className="flex flex-1 items-center gap-5">
                    <span className="m-label tabular-nums text-white">
                        {String(at + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                    </span>
                    <span className="relative h-[2px] max-w-xs flex-1 bg-[#262626]" aria-hidden="true">
                        <span
                            className="absolute inset-y-0 left-0 bg-white transition-[width] duration-500 ease-glide"
                            style={{ width: `${((at + 1) / projects.length) * 100}%` }}
                        />
                    </span>
                </div>
                <div className="flex gap-3">
                    <button onClick={() => go(-1)} aria-label="Previous project" className="m-circle">
                        <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button onClick={() => go(1)} aria-label="Next project" className="m-circle">
                        <ChevronRight className="h-5 w-5" />
                    </button>
                </div>
            </div>

            <CaseStudy project={open} onClose={() => setOpen(null)} />
        </section>
    )
}

function Card({ project, i, onOpen }: { project: Project; i: number; onOpen: () => void }) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-5% 0px" }}
            transition={{ duration: 1, delay: Math.min(i, 3) * 0.08, ease: GLIDE }}
            className="group relative flex w-[86vw] shrink-0 snap-start flex-col bg-[#1a1a1a] p-6 sm:w-[440px] md:p-8"
        >
            <span className="m-stripe absolute inset-x-0 top-0 origin-left scale-x-0 transition-transform duration-700 ease-glide group-hover:scale-x-100" />

            <div className="flex items-start justify-between">
                <span className="m-label text-[#7e7e7e]">
                    Project {project.index} · {project.year}
                </span>
                <span className="font-display text-6xl leading-none text-white/10 transition-colors duration-500 group-hover:text-white/30">
                    {project.index}
                </span>
            </div>

            <h3 className="m-h3 mt-8">{project.title}</h3>
            <p className="m-label mt-3 text-[#7e7e7e]">{project.subtitle}</p>
            <p className="mt-5 text-lg leading-snug text-[#bbb]">{project.summary}</p>

            <dl className="mt-7 grid grid-cols-3 gap-px bg-[#3c3c3c]">
                {project.metrics.map((m) => (
                    <div key={m.label} className="bg-[#0d0d0d] p-3">
                        <dt className="m-label !text-[0.6875rem] text-[#7e7e7e]">{m.label}</dt>
                        <dd className="mt-1 font-display text-2xl leading-none tracking-[1px] text-white">{m.value}</dd>
                    </div>
                ))}
            </dl>

            <p className="m-label mt-6 leading-relaxed text-[#7e7e7e]">{project.stack.join("  /  ")}</p>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                <button onClick={onOpen} className="m-link group/open" aria-label={`${project.title} case study`}>
                    Explore this project
                    <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-glide group-hover/open:translate-x-1" />
                </button>
                <div className="flex items-center gap-5">
                    {project.live ? (
                        <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="m-link underline underline-offset-4"
                        >
                            Live
                        </a>
                    ) : null}
                    {project.repo ? (
                        <a
                            href={project.repo}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="m-link underline underline-offset-4"
                        >
                            Code
                        </a>
                    ) : null}
                </div>
            </div>
            {!project.repo && project.linkNote ? (
                <p className="m-label mt-4 !normal-case !tracking-normal text-[#7e7e7e]">{project.linkNote}</p>
            ) : null}
        </motion.article>
    )
}
