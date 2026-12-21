"use client"

import { motion } from "framer-motion"
import { proficiency, skillGroups } from "@/lib/content"
import { BmwHeading } from "@/components/bmw/heading"
import { Reveal } from "@/components/ui/reveal"

const GLIDE = [0.16, 1, 0.3, 1] as const

/** Two columns of specification: depth as thin gauges, tooling as ruled
 *  cells of plain captions. */
export function BmwSkills() {
    return (
        <section id="skills" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-20 md:px-10 md:py-24">
            <BmwHeading
                eyebrow="Capabilities"
                lines={["The toolkit,", "and how deep it goes"]}
                lead="What I reach for daily, and what each of these actually buys in production."
            />

            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-6">
                    <p className="m-label mb-2 flex justify-between text-[#7e7e7e]">
                        <span>Depth</span>
                        <span>Cadence</span>
                    </p>
                    <div className="flex flex-col">
                        {proficiency.map((skill, i) => (
                            <Reveal key={skill.name} delay={i * 0.05}>
                                <div className="border-t border-[#3c3c3c] py-6">
                                    <div className="flex items-baseline justify-between gap-4">
                                        <h3 className="m-title !text-xl">{skill.name}</h3>
                                        <span
                                            className={`m-label shrink-0 ${
                                                skill.level === "Daily" ? "text-white" : "text-[#7e7e7e]"
                                            }`}
                                        >
                                            {skill.level}
                                        </span>
                                    </div>
                                    <div className="mt-4 h-[3px] w-full bg-[#262626]" aria-hidden="true">
                                        <motion.div
                                            className="h-full origin-left bg-white"
                                            initial={{ scaleX: 0 }}
                                            whileInView={{ scaleX: skill.value / 100 }}
                                            viewport={{ once: true, margin: "-10% 0px" }}
                                            transition={{ duration: 1.5, delay: 0.1 + i * 0.06, ease: GLIDE }}
                                        />
                                    </div>
                                    <p className="mt-4 max-w-lg text-base leading-snug text-[#bbb]">{skill.note}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>

                <div className="lg:col-span-6">
                    <p className="m-label mb-2 flex justify-between text-[#7e7e7e]">
                        <span>Tooling</span>
                        <span>{skillGroups.reduce((n, g) => n + g.items.length, 0)} tools</span>
                    </p>
                    <div className="flex flex-col gap-px bg-[#3c3c3c]">
                        {skillGroups.map((group, i) => (
                            <Reveal key={group.title} delay={i * 0.07} className="bg-[#0d0d0d]">
                                <div className="p-6 md:p-8">
                                    <h3 className="m-title">{group.title}</h3>
                                    <p className="mt-2 text-base leading-snug text-[#bbb]">{group.blurb}</p>
                                    <p className="m-label mt-5 leading-loose text-white">
                                        {group.items.join("  /  ")}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
