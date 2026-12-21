"use client"

import { MaskLines, Reveal } from "@/components/ui/reveal"

/** Mono label, big light headline, optional intro at near-headline size. */
export function FigmaHeading({
    eyebrow,
    lines,
    lead,
}: {
    eyebrow: string
    lines: string[]
    lead?: string
}) {
    return (
        <div className="mb-10 max-w-4xl md:mb-14">
            <Reveal>
                <p className="f-eyebrow">{eyebrow}</p>
            </Reveal>
            <MaskLines lines={lines} className="f-h2 mt-4" delay={0.05} />
            {lead ? (
                <Reveal delay={0.15}>
                    <p className="f-sub mt-6 max-w-2xl">{lead}</p>
                </Reveal>
            ) : null}
        </div>
    )
}
