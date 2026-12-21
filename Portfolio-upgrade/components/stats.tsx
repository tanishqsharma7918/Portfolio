"use client"

import { stats } from "@/lib/content"
import { Counter, Reveal } from "@/components/ui/reveal"
import { DrawLine } from "@/components/ui/draw-line"

/**
 * Four spec cells between two rules: the value in the display face, the
 * label under it in the caption voice. No box around any of them.
 */
export function Stats() {
    return (
        <section className="shell py-24 md:py-[7.5rem]">
            <DrawLine />
            <div className="grid grid-cols-2 md:grid-cols-4">
                {stats.map((stat, i) => (
                    <Reveal key={stat.label} delay={i * 0.1}>
                        <div
                            className={`flex h-full flex-col py-10 md:py-14 ${
                                i % 2 === 1 ? "border-l border-fg/15 pl-6" : "pr-6"
                            } ${i > 0 ? "md:border-l md:border-fg/15 md:pl-10 md:pr-6" : "md:pr-6"}`}
                        >
                            <span className="flex items-baseline whitespace-nowrap font-display font-light leading-none text-fg">
                                <Counter
                                    value={stat.value}
                                    prefix={stat.prefix}
                                    className="text-[3.25rem] tracking-[0.04em] tabular-nums md:text-[5rem]"
                                />
                                <span className="ml-1 text-[1.5rem] text-muted md:text-[2.25rem]">
                                    {stat.suffix}
                                </span>
                            </span>

                            <span className="eyebrow mt-6 !text-fg">{stat.label}</span>

                            <span className="mt-3 max-w-[26ch] text-sm leading-relaxed text-muted">
                                {stat.note}
                            </span>
                        </div>
                    </Reveal>
                ))}
            </div>
            <DrawLine delay={0.2} />
        </section>
    )
}
