"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { ArrowUpRight, Github } from "lucide-react"
import { projects, type Project } from "@/lib/content"
import { CaseStudy } from "@/components/projects"
import { FigmaHeading } from "@/components/figma/heading"

const GLIDE = [0.16, 1, 0.3, 1] as const

const TONES = [
    { block: "bg-lime", card: "bg-white/70", dark: false },
    { block: "bg-navy text-white", card: "bg-white/10", dark: true },
    { block: "bg-coral", card: "bg-white/70", dark: false },
    { block: "bg-lilac", card: "bg-white/70", dark: false },
    { block: "bg-mint", card: "bg-white/70", dark: false },
]

/**
 * Each project is one oversized colour block. On wide screens they stack like
 * sticky notes: every block pins just below the one before it, so scrolling
 * lays the next one over the last.
 */
export function FigmaProjects() {
    const [open, setOpen] = useState<Project | null>(null)

    return (
        <section id="work" className="mx-auto max-w-[1280px] scroll-mt-20 px-4 py-16 md:px-8 md:py-24">
            <FigmaHeading
                eyebrow="Selected work"
                lines={["Systems that", "earn their keep"]}
                lead="Six builds where the measurable outcome mattered more than the demo. Open any one for the full case study."
            />

            <div className="flex flex-col gap-6">
                {projects.map((project, i) => (
                    <Block
                        key={project.id}
                        project={project}
                        index={i}
                        tone={TONES[i % TONES.length]}
                        onOpen={() => setOpen(project)}
                    />
                ))}
            </div>

            <CaseStudy project={open} onClose={() => setOpen(null)} />
        </section>
    )
}

function Block({
    project,
    index,
    tone,
    onOpen,
}: {
    project: Project
    index: number
    tone: (typeof TONES)[number]
    onOpen: () => void
}) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 60, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 1.1, ease: GLIDE }}
            style={{ top: 88 + index * 14 }}
            className={`grid gap-8 rounded-[24px] p-7 md:sticky md:grid-cols-12 md:gap-10 md:p-12 ${tone.block}`}
        >
            <div className="flex flex-col md:col-span-7">
                <p className="f-eyebrow">
                    Project {project.index} · {project.year}
                </p>
                <h3 className="f-h2 mt-4">{project.title}</h3>
                <p className="f-sub mt-3">{project.subtitle}</p>
                <p className="mt-6 max-w-xl text-lg font-[330] leading-snug">{project.summary}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tag) => (
                        <span
                            key={tag}
                            className={`f-chip ${tone.dark ? "!bg-white/15 text-white" : ""}`}
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                        onClick={onOpen}
                        className={tone.dark ? "f-btn-2" : "f-btn"}
                    >
                        Case study
                        <ArrowUpRight className="h-5 w-5" />
                    </button>
                    {project.repo ? (
                        <a
                            href={project.repo}
                            target="_blank"
                            rel="noreferrer noopener"
                            aria-label={`${project.title} on GitHub`}
                            className={`flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 hover:scale-110 ${
                                tone.dark ? "bg-white/15 text-white" : "bg-white text-black"
                            }`}
                        >
                            <Github className="h-4 w-4" />
                        </a>
                    ) : null}
                    {project.live ? (
                        <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="text-lg font-[480] underline underline-offset-4"
                        >
                            Live demo
                        </a>
                    ) : null}
                    {!project.repo && project.linkNote ? (
                        <span className="text-sm font-[400] opacity-80">{project.linkNote}</span>
                    ) : null}
                </div>
            </div>

            <div className="flex flex-col gap-3 md:col-span-5">
                {project.metrics.map((metric) => (
                    <div
                        key={metric.label}
                        className={`flex items-end justify-between gap-4 rounded-[8px] p-5 ${tone.card}`}
                    >
                        <span className="f-eyebrow max-w-[14ch]">{metric.label}</span>
                        <span className="text-[clamp(2.25rem,4vw,3.5rem)] font-[340] leading-none tracking-[-0.03em]">
                            {metric.value}
                        </span>
                    </div>
                ))}
            </div>
        </motion.article>
    )
}
