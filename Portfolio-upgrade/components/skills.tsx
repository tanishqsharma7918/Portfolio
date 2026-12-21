"use client"

import { motion } from "framer-motion"
import { proficiency, skillGroups } from "@/lib/content"
import { SectionHeading } from "@/components/ui/section-heading"
import { Reveal } from "@/components/ui/reveal"

const GLIDE = [0.16, 1, 0.3, 1] as const

/**
 * Two columns of specification. Depth is a single hairline filled to the
 * level — read it like a gauge, not a loading bar. Tooling is plain text in
 * the caption voice, grouped under a title with a rule above each group.
 */
export function Skills() {
    return (
        <section id="skills" className="shell scroll-mt-24 py-24 md:py-[7.5rem]">
            <SectionHeading
                eyebrow="Capabilities"
                index="05"
                lines={["The toolkit,", "and how deep it goes"]}
                lead="What I reach for daily, and what each of these actually buys in production."
            />

            <div className="mt-20 grid gap-20 lg:mt-28 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-24">
                <div className="flex flex-col">
                    <Reveal>
                        <div className="mb-2 flex items-baseline justify-between">
                            <span className="eyebrow">Depth</span>
                            <span className="eyebrow">Cadence</span>
                        </div>
                    </Reveal>

                    <div className="flex flex-col">
                        {proficiency.map((skill, i) => (
                            <Reveal key={skill.name} delay={i * 0.05}>
                                <div className="border-t border-fg/15 py-7 first:mt-4">
                                    <div className="flex items-baseline justify-between gap-6">
                                        <h3 className="text-title">{skill.name}</h3>
                                        <span
                                            className={`eyebrow shrink-0 ${
                                                skill.level === "Daily" ? "!text-fg" : ""
                                            }`}
                                        >
                                            {skill.level}
                                        </span>
                                    </div>

                                    <div className="relative mt-5 h-px w-full bg-fg/15" aria-hidden="true">
                                        <motion.span
                                            className="absolute inset-y-0 left-0 w-full origin-left bg-fg"
                                            initial={{ scaleX: 0 }}
                                            whileInView={{ scaleX: skill.value / 100 }}
                                            viewport={{ once: true, margin: "-10% 0px" }}
                                            transition={{ duration: 1.6, delay: 0.1 + i * 0.06, ease: GLIDE }}
                                        />
                                    </div>

                                    <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-muted">
                                        {skill.note}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col">
                    <Reveal>
                        <div className="mb-2 flex items-baseline justify-between">
                            <span className="eyebrow">Tooling</span>
                            <span className="eyebrow">
                                {skillGroups.reduce((n, g) => n + g.items.length, 0)} tools
                            </span>
                        </div>
                    </Reveal>

                    {skillGroups.map((group, i) => (
                        <Reveal key={group.title} delay={i * 0.06}>
                            <div className="border-t border-fg/15 py-7 first:mt-4">
                                <h3 className="text-title">{group.title}</h3>
                                <p className="mt-2 text-pretty text-base leading-relaxed text-muted">
                                    {group.blurb}
                                </p>
                                <p className="eyebrow mt-5 !text-fg/85 leading-loose">
                                    {group.items.join("  /  ")}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
