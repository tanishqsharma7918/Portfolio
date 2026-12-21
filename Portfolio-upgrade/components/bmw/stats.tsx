"use client"

import { stats } from "@/lib/content"
import { Counter, Reveal } from "@/components/ui/reveal"
import { Stripe } from "@/components/bmw/stripe"

/** Spec cells: a value in the display face, a caption underneath, hairlines
 *  between. */
export function BmwStats() {
    return (
        <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-24">
            <Stripe className="mb-10" />
            <div className="grid gap-px bg-[#3c3c3c] sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, i) => (
                    <Reveal key={stat.label} delay={i * 0.08} className="bg-[#0d0d0d]">
                        <div className="group flex h-full min-h-[280px] flex-col justify-between p-6 md:p-8">
                            <span className="m-label text-[#7e7e7e]">0{i + 1}</span>
                            <div>
                                <span className="flex items-baseline whitespace-nowrap font-display text-[clamp(3.25rem,6vw,5rem)] leading-none tracking-[2px] text-white">
                                    <Counter value={stat.value} prefix={stat.prefix} />
                                    <span className="ml-1 text-[0.5em] text-[#7e7e7e] transition-colors duration-500 group-hover:text-white">
                                        {stat.suffix}
                                    </span>
                                </span>
                                <p className="m-label mt-5 text-white">{stat.label}</p>
                                <p className="mt-2 text-base leading-snug text-[#bbb]">{stat.note}</p>
                            </div>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    )
}
