"use client"

import { motion, useScroll, useSpring, useTransform } from "framer-motion"
import { useEffect, useState } from "react"

/** Chapters, in page order. Index here is what the headings print. */
const CHAPTERS = [
    { id: "home", label: "Launch" },
    { id: "about", label: "Crew" },
    { id: "work", label: "Missions" },
    { id: "experience", label: "Flight log" },
    { id: "skills", label: "Payload" },
    { id: "praise", label: "Reports" },
    { id: "contact", label: "Comms" },
]

/**
 * Scroll as ascent. A hairline across the top fills with progress, and a
 * telemetry readout in the corner climbs to the ISS's altitude and orbital
 * speed as you reach the end of the page. Everything is a motion value
 * rendered directly, so nothing re-renders on scroll except the chapter name.
 */
export function Hud() {
    const { scrollYProgress } = useScroll()
    const p = useSpring(scrollYProgress, { stiffness: 90, damping: 28, mass: 0.4 })
    const alt = useTransform(p, (v) => String(Math.round(v * 408)).padStart(3, "0"))
    const vel = useTransform(p, (v) => Math.round(v * 27600).toLocaleString("en-US"))
    const [active, setActive] = useState(0)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
                if (visible) {
                    const i = CHAPTERS.findIndex((c) => c.id === visible.target.id)
                    if (i >= 0) setActive(i)
                }
            },
            { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
        )
        CHAPTERS.forEach((c) => {
            const el = document.getElementById(c.id)
            if (el) observer.observe(el)
        })
        return () => observer.disconnect()
    }, [])

    const chapter = CHAPTERS[active]

    return (
        <>
            <motion.div
                aria-hidden="true"
                className="fixed inset-x-0 top-0 z-[120] h-[2px] origin-left bg-fg"
                style={{ scaleX: p }}
            />

            {/* The hero carries its own readouts, so the HUD waits until the
                page has left it. */}
            <motion.div
                aria-hidden="true"
                initial={false}
                animate={{ opacity: active > 0 ? 1 : 0, y: active > 0 ? 0 : 12 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="glass pointer-events-none fixed bottom-5 right-5 z-[60] hidden items-stretch gap-6 px-5 py-3.5 md:flex"
            >
                <Readout label={`Ch ${String(active + 1).padStart(2, "0")} / ${String(CHAPTERS.length).padStart(2, "0")}`}>
                    <span className="block min-w-[5.5rem]">{chapter.label}</span>
                </Readout>
                <Readout label="Altitude">
                    <motion.span className="tabular-nums">{alt}</motion.span>
                    <span className="ml-1 text-xs text-muted">KM</span>
                </Readout>
                <Readout label="Velocity">
                    <motion.span className="tabular-nums">{vel}</motion.span>
                    <span className="ml-1 text-xs text-muted">KM/H</span>
                </Readout>
            </motion.div>
        </>
    )
}

function Readout({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className="flex flex-col gap-1.5">
            <span className="eyebrow !text-[0.6875rem]">{label}</span>
            <span className="font-display text-2xl font-semibold uppercase leading-none tracking-[0.06em]">
                {children}
            </span>
        </div>
    )
}
