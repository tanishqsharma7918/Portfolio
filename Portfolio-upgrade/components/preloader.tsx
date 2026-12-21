"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"
import { profile } from "@/lib/content"
import { lockScroll, unlockScroll } from "@/lib/scroll-lock"

const GLIDE = [0.16, 1, 0.3, 1] as const
const DURATION = 2000

/**
 * Runs once per session. A black screen, the wordmark opening up letter by
 * letter, one hairline filling underneath — then the curtain lifts. The count
 * is wall-clock driven, so a throttled tab slows the frames but never stalls
 * the wait.
 */
export function Preloader() {
    const [done, setDone] = useState(true)
    const [count, setCount] = useState(0)

    useEffect(() => {
        const seen = sessionStorage.getItem("intro-seen")
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (seen || reduced) return

        setDone(false)
        lockScroll()

        const start = performance.now()
        let raf = 0
        let settled = false

        const finish = () => {
            if (settled) return
            settled = true
            setCount(100)
            sessionStorage.setItem("intro-seen", "1")
            window.setTimeout(() => {
                setDone(true)
                unlockScroll()
            }, 500)
        }

        const tick = (now: number) => {
            const p = Math.min(1, (now - start) / DURATION)
            setCount(Math.round((1 - Math.pow(1 - p, 2.4)) * 100))
            if (p >= 1) {
                finish()
                return
            }
            raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)

        // Nothing keeps the visitor behind a curtain.
        const bail = window.setTimeout(finish, DURATION + 900)

        return () => {
            cancelAnimationFrame(raf)
            window.clearTimeout(bail)
            unlockScroll()
        }
    }, [])

    return (
        <AnimatePresence>
            {!done && (
                <motion.div
                    className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-bg px-6"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1, ease: GLIDE }}
                >
                    <motion.span
                        className="font-display text-lg uppercase text-fg md:text-2xl"
                        initial={{ letterSpacing: "0.7em", opacity: 0 }}
                        animate={{ letterSpacing: "0.43em", opacity: 1 }}
                        transition={{ duration: 2.2, ease: GLIDE }}
                    >
                        {profile.name}
                    </motion.span>

                    <div className="mt-10 h-px w-48 overflow-hidden bg-fg/15 md:w-64">
                        <div className="h-full bg-fg" style={{ width: `${count}%` }} />
                    </div>

                    <span className="eyebrow mt-5 tabular-nums">{String(count).padStart(3, "0")}</span>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
