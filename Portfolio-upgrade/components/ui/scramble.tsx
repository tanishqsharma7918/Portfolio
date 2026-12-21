"use client"

import { useInView } from "framer-motion"
import { useEffect, useRef, useState } from "react"

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>_+"

/**
 * A line of text that decodes itself: every character cycles through noise
 * and locks, left to right, the first time the line scrolls into view.
 *
 * The real text is always in the DOM for crawlers and screen readers; the
 * animated copy is a decoration on top. `hold` keeps the line invisible until
 * the decode starts, for text that is already on screen at load.
 */
export function Scramble({
    text,
    delay = 0,
    duration = 900,
    hold = false,
    className,
}: {
    text: string
    delay?: number
    duration?: number
    hold?: boolean
    className?: string
}) {
    const wrap = useRef<HTMLSpanElement | null>(null)
    const node = useRef<HTMLSpanElement | null>(null)
    const inView = useInView(wrap, { once: true, margin: "-8% 0px" })
    const [started, setStarted] = useState(!hold)

    useEffect(() => {
        if (!inView) return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setStarted(true)
            return
        }

        let raf = 0
        const t0 = performance.now() + delay
        const tick = (now: number) => {
            if (now < t0) {
                raf = requestAnimationFrame(tick)
                return
            }
            setStarted(true)
            const p = Math.min(1, (now - t0) / duration)
            const locked = Math.floor(p * text.length)
            if (node.current) {
                node.current.textContent = text
                    .split("")
                    .map((c, i) =>
                        c === " " || i < locked
                            ? c
                            : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
                    )
                    .join("")
            }
            if (p < 1) raf = requestAnimationFrame(tick)
            else if (node.current) node.current.textContent = text
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [inView, text, delay, duration])

    return (
        <span ref={wrap} className={className} style={{ opacity: started ? 1 : 0 }}>
            <span className="sr-only">{text}</span>
            <span ref={node} aria-hidden="true">
                {text}
            </span>
        </span>
    )
}
