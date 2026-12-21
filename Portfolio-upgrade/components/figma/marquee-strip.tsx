"use client"

import { marqueeItems } from "@/lib/content"

/** A thin black strip of tools, scrolling as two identical tracks so the
 *  seam falls exactly where the second copy begins. */
export function MarqueeStrip() {
    const row = [...marqueeItems, ...marqueeItems]

    return (
        <section aria-hidden="true" className="mt-10 bg-black text-white">
            <div className="flex h-10 items-center overflow-hidden">
                <div className="flex w-max animate-marquee items-center gap-8 pr-8">
                    {row.map((item, i) => (
                        <span key={`${item}-${i}`} className="flex items-center gap-8">
                            <span className="whitespace-nowrap text-base font-[400]">{item}</span>
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                        </span>
                    ))}
                </div>
            </div>
        </section>
    )
}
