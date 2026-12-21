"use client"

import { motion } from "framer-motion"
import { proficiency, skillGroups } from "@/lib/content"
import { FigmaHeading } from "@/components/figma/heading"
import { Reveal } from "@/components/ui/reveal"

const GLIDE = [0.16, 1, 0.3, 1] as const

/** Two panels: depth as pill gauges on cream, tooling as chips on lilac. */
export function FigmaSkills() {
    return (
        <section id="skills" className="mx-auto max-w-[1280px] scroll-mt-20 px-4 py-16 md:px-8 md:py-24">
            <FigmaHeading
                eyebrow="Capabilities"
                lines={["The toolkit,", "and how deep it goes"]}
                lead="What I reach for daily, and what each of these actually buys in production."
            />

            <div className="grid gap-4 lg:grid-cols-12">
                <Reveal className="lg:col-span-7">
                    <div className="h-full rounded-[24px] bg-cream p-7 md:p-10">
                        <p className="f-eyebrow">Depth</p>
                        <div className="mt-6 flex flex-col gap-7">
                            {proficiency.map((skill, i) => (
                                <div key={skill.name}>
                                    <div className="flex items-baseline justify-between gap-4">
                                        <h3 className="text-xl font-[700] leading-snug">{skill.name}</h3>
                                        <span className="f-eyebrow shrink-0">{skill.level}</span>
                                    </div>
                                    <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white" aria-hidden="true">
                                        <motion.div
                                            className="h-full origin-left rounded-full bg-black"
                                            initial={{ scaleX: 0 }}
                                            whileInView={{ scaleX: skill.value / 100 }}
                                            viewport={{ once: true, margin: "-10% 0px" }}
                                            transition={{ duration: 1.4, delay: 0.1 + i * 0.07, ease: GLIDE }}
                                            style={{ width: "100%" }}
                                        />
                                    </div>
                                    <p className="mt-3 max-w-lg text-base font-[330] leading-snug">{skill.note}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </Reveal>

                <div className="flex flex-col gap-4 lg:col-span-5">
                    {skillGroups.map((group, i) => (
                        <Reveal key={group.title} delay={i * 0.08}>
                            <div className={`rounded-[24px] p-7 ${["bg-lilac", "bg-lime", "bg-pink"][i % 3]}`}>
                                <h3 className="text-xl font-[700] leading-snug">{group.title}</h3>
                                <p className="mt-2 text-base font-[330] leading-snug">{group.blurb}</p>
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {group.items.map((item) => (
                                        <span key={item} className="f-chip">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
