"use client"

import type { ReactNode } from "react"
import { DrawLine } from "./draw-line"
import { Scramble } from "./scramble"
import { MaskLines, Reveal } from "./reveal"

export function SectionHeading({
    eyebrow,
    index,
    lines,
    lead,
    align = "left",
    action,
}: {
    eyebrow: string
    /** Chapter number, printed as "03" beside the label. */
    index?: string
    lines: string[]
    lead?: string
    align?: "left" | "center"
    action?: ReactNode
}) {
    const centered = align === "center"

    return (
        <div>
            <DrawLine className="mb-8 md:mb-12" />

            <div
                className={
                    centered
                        ? "flex flex-col items-center text-center"
                        : "flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
                }
            >
                <div className={centered ? "max-w-3xl" : "max-w-4xl"}>
                    <Reveal>
                        <div
                            className={`mb-6 flex items-center gap-4 ${centered ? "justify-center" : ""}`}
                        >
                            {index ? (
                                <span className="eyebrow !text-fg">
                                    <Scramble text={index} />
                                </span>
                            ) : null}
                            <span aria-hidden="true" className="h-px w-10 bg-fg/30" />
                            <span className="eyebrow">
                                <Scramble text={eyebrow} delay={150} />
                            </span>
                        </div>
                    </Reveal>

                    <MaskLines lines={lines} className="text-headline" delay={0.05} />

                    {lead ? (
                        <Reveal delay={0.15}>
                            <p
                                className={`mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted md:text-lg ${centered ? "mx-auto" : ""}`}
                            >
                                {lead}
                            </p>
                        </Reveal>
                    ) : null}
                </div>

                {action ? <Reveal delay={0.2}>{action}</Reveal> : null}
            </div>
        </div>
    )
}
