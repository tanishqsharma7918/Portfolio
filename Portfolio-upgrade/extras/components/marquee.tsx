"use client"

import { marqueeItems } from "@/lib/content"

/**
 * Two identical tracks scrolling as one 200%-wide row, translated -50%.
 * The seam lands exactly where the second copy begins, so the loop is
 * invisible without any JS measuring.
 */
export function Marquee() {
    const row = [...marqueeItems, ...marqueeItems]

    return (
        <section
            aria-hidden="true"
            className="relative border-y border-fg/15 py-5 md:py-7"
        >
            <div className="mask-fade-x flex overflow-hidden">
                <div className="flex w-max animate-marquee items-center gap-10 pr-10 md:gap-14 md:pr-14">
                    {row.map((item, i) => (
                        <span key={`${item}-${i}`} className="flex items-center gap-10 md:gap-14">
                            <span
                                className={`whitespace-nowrap font-display text-4xl font-bold uppercase tracking-[0.04em] md:text-6xl ${
                                    i % 2 ? "text-outline" : "text-fg/90"
                                }`}
                            >
                                {item}
                            </span>
                            <span className="h-2 w-2 shrink-0 rotate-45 border border-fg/50" />
                        </span>
                    ))}
                </div>
            </div>
        </section>
    )
}
