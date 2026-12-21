"use client"

import { stats } from "@/lib/content"
import { Counter, Reveal } from "@/components/ui/reveal"
import { DrawLine } from "@/components/ui/draw-line"

/**
 * Read as telemetry: four channels between two rules, the figure set in the
 * display face at a size that needs no explaining. A rule under each channel
 * sweeps in on hover, the way a console highlights the row you are on.
 */
export function Stats() {
    return (
        <section className="shell py-12 md:py-20">
            <DrawLine />
            <div className="grid grid-cols-2 md:grid-cols-4">
                {stats.map((stat, i) => (
                    <Reveal key={stat.label} delay={i * 0.08}>
                        <div
                            className={`group relative flex h-full flex-col py-10 md:py-14 ${
                                i % 2 === 1 ? "border-l border-fg/15 pl-6" : "pr-6"
                            } ${i > 0 ? "md:border-l md:border-fg/15 md:pl-8 md:pr-8" : "md:pr-8"}`}
                        >
                            <span className="eyebrow mb-6">
                                Channel {String(i + 1).padStart(2, "0")}
                            </span>

                            <span className="flex items-baseline whitespace-nowrap font-display font-bold leading-[0.85]">
                                <Counter
                                    value={stat.value}
                                    prefix={stat.prefix}
                                    className="text-[4.5rem] tabular-nums md:text-[7.5rem]"
                                />
                                <span className="ml-1 text-[2rem] text-muted md:text-[3.5rem]">
                                    {stat.suffix}
                                </span>
                            </span>

                            <span className="mt-6 font-display text-lg font-semibold uppercase tracking-[0.12em] md:text-xl">
                                {stat.label}
                            </span>

                            <span className="mt-2 max-w-[24ch] text-xs leading-relaxed text-muted">
                                {stat.note}
                            </span>

                            <span
                                aria-hidden="true"
                                className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-fg transition-transform duration-700 ease-glide group-hover:scale-x-100"
                            />
                        </div>
                    </Reveal>
                ))}
            </div>
            <DrawLine delay={0.2} />
        </section>
    )
}
