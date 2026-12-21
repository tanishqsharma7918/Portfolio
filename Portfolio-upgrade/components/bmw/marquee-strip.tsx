"use client"

import { marqueeItems } from "@/lib/content"

/** Tools, scrolling between two hairlines — two identical tracks so the seam
 *  lands exactly where the second copy begins. */
export function MarqueeStrip() {
    const row = [...marqueeItems, ...marqueeItems]

    return (
        <section aria-hidden="true" className="border-y border-[#3c3c3c] bg-black">
            <div className="flex h-12 items-center overflow-hidden">
                <div className="flex w-max animate-marquee items-center gap-8 pr-8">
                    {row.map((item, i) => (
                        <span key={`${item}-${i}`} className="flex items-center gap-8">
                            <span className="m-label whitespace-nowrap text-[#bbb]">{item}</span>
                            <span className="h-3 w-[3px] shrink-0 bg-[#1c69d4]" />
                        </span>
                    ))}
                </div>
            </div>
        </section>
    )
}
