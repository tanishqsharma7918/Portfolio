"use client"

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Github, X } from "lucide-react"
import { projects, type Project } from "@/lib/content"
import { SectionHeading } from "@/components/ui/section-heading"
import { Reveal } from "@/components/ui/reveal"
import { lockScroll, unlockScroll } from "@/lib/scroll-lock"
import { useSkin } from "@/lib/skin"

const GLIDE = [0.16, 1, 0.3, 1] as const

/**
 * A model line-up. Each project is a full-width band between two hairlines:
 * name and story on the left, specifications on the right. The name's
 * tracking opens up as the band crosses the middle of the screen — the only
 * motion on the page that is tied to position rather than to entry.
 */
export function Projects() {
    const [open, setOpen] = useState<Project | null>(null)
    const apple = useSkin() === "apple"

    return (
        <section id="work" className="scroll-mt-24 py-24 md:py-[7.5rem]">
            <div className="shell">
                <SectionHeading
                    eyebrow="Selected work"
                    index="03"
                    lines={["Systems that", "earn their keep"]}
                    lead="Six builds where the measurable outcome mattered more than the demo. Open any one for the full case study."
                />
            </div>

            {apple ? (
                <div className="shell mt-16 grid gap-3 md:mt-20 md:grid-cols-2">
                    {projects.map((project, i) => (
                        <Tile
                            key={project.id}
                            project={project}
                            dark={(i + Math.floor(i / 2)) % 2 === 0}
                            wide={projects.length % 2 === 1 && i === projects.length - 1}
                            onOpen={() => setOpen(project)}
                        />
                    ))}
                </div>
            ) : (
                <div className="mt-20 md:mt-28">
                    {projects.map((project) => (
                        <Band key={project.id} project={project} onOpen={() => setOpen(project)} />
                    ))}
                    <div className="hairline" />
                </div>
            )}

            <CaseStudy project={open} onClose={() => setOpen(null)} />
        </section>
    )
}

/* ------------------------------------------------------------------ */

/**
 * The second look's version of a project: a rounded tile, light or dark in a
 * checkerboard, one oversized figure and one line. It scales up into place as
 * it enters rather than fading, which is what makes the grid feel assembled
 * by the scroll.
 */
function Tile({
    project,
    dark,
    wide,
    onOpen,
}: {
    project: Project
    dark: boolean
    wide: boolean
    onOpen: () => void
}) {
    const lead = project.metrics[0]

    return (
        <motion.article
            initial={{ opacity: 0, scale: 0.93, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 1.1, ease: GLIDE }}
            className={`flex min-h-[580px] flex-col items-center rounded-[18px] px-8 pb-12 pt-14 text-center ${
                dark ? "bg-[#1d1d1f] text-[#f5f5f7]" : "bg-[#f5f5f7] text-[#1d1d1f]"
            } ${wide ? "md:col-span-2" : ""}`}
        >
            <h3 className="text-[2rem] font-semibold leading-[1.1] md:text-[2.5rem]">
                {project.title}
            </h3>
            <p className="mt-2 max-w-md text-lg opacity-75 md:text-xl">{project.subtitle}</p>

            <div className="my-auto flex flex-col items-center py-10">
                <span className="bg-gradient-to-b from-[#2997ff] to-[#0071e3] bg-clip-text text-[5.5rem] font-semibold leading-none text-transparent md:text-[7.5rem]">
                    {lead.value}
                </span>
                <span className="mt-3 text-lg opacity-75">{lead.label}</span>
            </div>

            <p className="mb-8 max-w-md text-sm opacity-60">{project.stack.join(" · ")}</p>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                <button
                    onClick={onOpen}
                    className="pill inline-flex items-center rounded-full border border-fg px-8 py-3.5 text-fg"
                >
                    Case study
                </button>
                {project.repo ? (
                    <a
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-lg text-[#2997ff] hover:underline"
                    >
                        Source code ›
                    </a>
                ) : null}
                {project.live ? (
                    <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-lg text-[#2997ff] hover:underline"
                    >
                        Live demo ›
                    </a>
                ) : null}
            </div>
        </motion.article>
    )
}

/* ------------------------------------------------------------------ */

function Band({ project, onOpen }: { project: Project; onOpen: () => void }) {
    const ref = useRef<HTMLElement | null>(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    })
    const tracking = useTransform(scrollYProgress, [0.15, 0.5, 0.85], ["0.03em", "0.08em", "0.03em"])

    return (
        <article ref={ref} className="group relative border-t border-fg/15">
            <div className="shell grid gap-12 py-16 md:grid-cols-12 md:gap-10 md:py-24">
                <div className="flex flex-col md:col-span-7">
                    <Reveal>
                        <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2">
                            <span className="eyebrow !text-fg">Mission {project.index}</span>
                            <span className="eyebrow">{project.year}</span>
                            <span className="eyebrow flex items-center gap-2">
                                <span className="h-1 w-1 rounded-full bg-fg" />
                                Complete
                            </span>
                        </div>
                    </Reveal>

                    <button
                        onClick={onOpen}
                        data-cursor-label="Open"
                        aria-label={`${project.title} case study`}
                        className="text-left"
                    >
                        <motion.h3
                            style={{ letterSpacing: tracking }}
                            className="text-headline transition-opacity duration-500 group-hover:opacity-80"
                        >
                            {project.title}
                        </motion.h3>
                    </button>
                    <Reveal delay={0.1}>
                        <p className="eyebrow mt-5">{project.subtitle}</p>
                    </Reveal>

                    <Reveal delay={0.15}>
                        <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-body md:text-xl">
                            {project.summary}
                        </p>
                    </Reveal>

                    <Reveal delay={0.2}>
                        <p className="eyebrow mt-8 max-w-xl leading-loose">
                            {project.stack.join("  /  ")}
                        </p>
                    </Reveal>

                    <Reveal delay={0.25}>
                        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                            <button
                                onClick={onOpen}
                                className="pill group/open inline-flex items-center gap-3 rounded-full border border-fg px-8 py-3.5 font-mono text-[0.8125rem] uppercase tracking-[0.18em] text-fg transition-colors duration-700 ease-glide hover:bg-fg hover:text-bg"
                            >
                                Case study
                                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-glide group-hover/open:-translate-y-0.5 group-hover/open:translate-x-0.5" />
                            </button>

                            {project.repo ? (
                                <a
                                    href={project.repo}
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    aria-label={`${project.title} on GitHub`}
                                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-fg/40 transition-colors hover:border-fg hover:bg-fg hover:text-bg"
                                >
                                    <Github className="h-4 w-4" />
                                </a>
                            ) : null}

                            {project.live ? (
                                <a
                                    href={project.live}
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    className="eyebrow link-underline !text-accent"
                                >
                                    Live demo
                                </a>
                            ) : null}

                            {!project.repo && project.linkNote ? (
                                <span className="eyebrow max-w-[22ch] leading-snug">
                                    {project.linkNote}
                                </span>
                            ) : null}
                        </div>
                    </Reveal>
                </div>

                {/* Specification cells */}
                <div className="md:col-span-5 md:pl-10">
                    <div className="flex flex-col">
                        {project.metrics.map((metric, i) => (
                            <Reveal key={metric.label} delay={0.1 + i * 0.1}>
                                <div className="flex items-end justify-between gap-6 border-t border-fg/15 py-7 first:border-t-0 first:pt-0 md:py-8">
                                    <span className="eyebrow">{metric.label}</span>
                                    <span className="font-display text-[2.25rem] font-light leading-none tracking-[0.04em] text-fg md:text-[3.25rem]">
                                        {metric.value}
                                    </span>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </article>
    )
}

/* ------------------------------------------------------------------ */

export function CaseStudy({ project, onClose }: { project: Project | null; onClose: () => void }) {
    useEffect(() => {
        if (!project) return
        lockScroll()
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
        window.addEventListener("keydown", onKey)
        return () => {
            unlockScroll()
            window.removeEventListener("keydown", onKey)
        }
    }, [project, onClose])

    return (
        <AnimatePresence>
            {project && (
                <>
                    <motion.div
                        className="fixed inset-0 z-[150] bg-bg/80 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        onClick={onClose}
                    />

                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${project.title} case study`}
                        data-lenis-prevent
                        className="fixed inset-x-0 bottom-0 z-[160] max-h-[92svh] overscroll-contain border-t border-fg/20 bg-bg [overflow-y:auto] [-webkit-overflow-scrolling:touch]"
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ duration: 0.8, ease: GLIDE }}
                    >
                        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-fg/15 bg-bg/90 px-6 py-4 backdrop-blur-xl md:px-12">
                            <span className="eyebrow !text-fg">
                                Mission {project.index} / {project.title}
                            </span>
                            <button
                                onClick={onClose}
                                aria-label="Close case study"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-fg/40 transition-colors hover:border-fg hover:bg-fg hover:text-bg"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="mx-auto w-full max-w-[900px] px-6 pb-24 pt-14 md:px-12">
                            <h2 className="text-headline">{project.title}</h2>
                            <p className="eyebrow mt-5">{project.subtitle}</p>

                            <p className="mt-10 text-pretty text-xl leading-relaxed text-body">
                                {project.summary}
                            </p>

                            <div className="mt-12 grid grid-cols-3 border-y border-fg/15">
                                {project.metrics.map((metric, i) => (
                                    <div
                                        key={metric.label}
                                        className={`py-7 ${i > 0 ? "border-l border-fg/15 pl-5" : ""}`}
                                    >
                                        <div className="font-display text-3xl font-light tracking-[0.04em] text-fg md:text-4xl">
                                            {metric.value}
                                        </div>
                                        <div className="eyebrow mt-3">{metric.label}</div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-14">
                                <span className="eyebrow">What I built</span>
                                <ul className="mt-6 flex flex-col">
                                    {project.highlights.map((point, i) => (
                                        <li
                                            key={i}
                                            className="flex gap-6 border-t border-fg/15 py-5 first:border-t-0"
                                        >
                                            <span className="eyebrow w-6 shrink-0 pt-1.5">
                                                {String(i + 1).padStart(2, "0")}
                                            </span>
                                            <span className="text-pretty text-lg leading-relaxed text-body">
                                                {point}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="mt-14">
                                <span className="eyebrow">Stack</span>
                                <p className="eyebrow mt-5 !text-fg leading-loose">
                                    {project.stack.join("  /  ")}
                                </p>
                            </div>

                            {!project.repo && project.linkNote ? (
                                <p className="eyebrow mt-14 border-t border-fg/15 pt-6">
                                    {project.linkNote}
                                </p>
                            ) : null}

                            {(project.repo || project.live) && (
                                <div className="mt-14 flex flex-wrap gap-4">
                                    {project.repo ? (
                                        <a
                                            href={project.repo}
                                            target="_blank"
                                            rel="noreferrer noopener"
                                            className="pill inline-flex items-center gap-3 rounded-full border border-fg px-8 py-3.5 font-mono text-[0.8125rem] uppercase tracking-[0.18em] text-fg transition-colors duration-700 hover:bg-fg hover:text-bg"
                                        >
                                            <Github className="h-4 w-4" />
                                            Repository
                                        </a>
                                    ) : null}
                                    {project.live ? (
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noreferrer noopener"
                                            className="pill inline-flex items-center gap-3 rounded-full border border-fg/40 px-8 py-3.5 font-mono text-[0.8125rem] uppercase tracking-[0.18em] text-fg transition-colors duration-700 hover:border-fg hover:bg-fg hover:text-bg"
                                        >
                                            Live demo
                                            <ArrowUpRight className="h-4 w-4" />
                                        </a>
                                    ) : null}
                                </div>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
