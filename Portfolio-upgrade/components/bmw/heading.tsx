"use client"

import { MaskLines, Reveal } from "@/components/ui/reveal"
import { Stripe } from "@/components/bmw/stripe"

/** Label, stripe, then a headline in capitals. */
export function BmwHeading({
    eyebrow,
    lines,
    lead,
}: {
    eyebrow: string
    lines: string[]
    lead?: string
}) {
    return (
        <div className="mb-12 max-w-5xl md:mb-16">
            <Reveal>
                <p className="m-label text-[#7e7e7e]">{eyebrow}</p>
            </Reveal>
            <Stripe className="mt-4 w-24" />
            <MaskLines lines={lines} className="m-h2 mt-8" delay={0.05} />
            {lead ? (
                <Reveal delay={0.15}>
                    <p className="m-lead mt-6 max-w-2xl">{lead}</p>
                </Reveal>
            ) : null}
        </div>
    )
}
