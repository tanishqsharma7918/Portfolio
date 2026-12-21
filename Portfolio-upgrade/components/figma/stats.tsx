"use client"

import { motion } from "framer-motion"
import { stats } from "@/lib/content"
import { Counter } from "@/components/ui/reveal"

const GLIDE = [0.16, 1, 0.3, 1] as const
const TONES = ["bg-lime", "bg-lilac", "bg-cream", "bg-mint"]

/** Four results, four pastel panels. Each rises and settles as it enters. */
export function FigmaStats() {
    return (
        <section className="mx-auto max-w-[1280px] px-4 py-16 md:px-8 md:py-24">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 50, rotate: i % 2 ? 1.2 : -1.2 }}
                        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                        viewport={{ once: true, margin: "-10% 0px" }}
                        transition={{ duration: 1.1, delay: i * 0.08, ease: GLIDE }}
                        className={`flex min-h-[300px] flex-col justify-between rounded-[24px] p-7 ${TONES[i % TONES.length]}`}
                    >
                        <span className="f-eyebrow">0{i + 1}</span>
                        <div>
                            <span className="flex items-baseline whitespace-nowrap text-[clamp(3.5rem,6vw,5rem)] font-[340] leading-none tracking-[-0.03em]">
                                <Counter value={stat.value} prefix={stat.prefix} />
                                <span className="ml-1 text-[0.55em]">{stat.suffix}</span>
                            </span>
                            <p className="mt-5 text-xl font-[480] leading-tight">{stat.label}</p>
                            <p className="mt-2 text-base font-[330] leading-snug">{stat.note}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
