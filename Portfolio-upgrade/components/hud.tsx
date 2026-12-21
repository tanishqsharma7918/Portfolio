"use client"

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion"
import { useEffect, useState } from "react"

const CHAPTERS = [
    { id: "home", label: "Launch" },
    { id: "about", label: "Profile" },
    { id: "work", label: "Missions" },
    { id: "experience", label: "Flight log" },
    { id: "skills", label: "Payload" },
    { id: "praise", label: "Reports" },
    { id: "contact", label: "Comms" },
]

/**
 * The one piece of mission control left: a hairline across the top that
 * fills with progress, and a quiet chapter index in the corner once the page
 * has left the hero. Plain monospace, no panel, no readouts.
 */
export function Hud() {
    const { scrollYProgress } = useScroll()
    const p = useSpring(scrollYProgress, { stiffness: 90, damping: 28, mass: 0.4 })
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
                className="fixed inset-x-0 top-0 z-[120] h-px origin-left bg-fg"
                style={{ scaleX: p }}
            />

            <AnimatePresence>
                {active > 0 && (
                    <motion.div
                        key={chapter.id}
                        aria-hidden="true"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="eyebrow pointer-events-none fixed bottom-5 left-6 z-[60] hidden md:left-10 md:block"
                    >
                        {String(active + 1).padStart(2, "0")} / {String(CHAPTERS.length).padStart(2, "0")}
                        <span className="mx-3 inline-block h-px w-6 bg-fg/30 align-middle" />
                        {chapter.label}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
