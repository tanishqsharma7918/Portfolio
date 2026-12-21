"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"
import { profile } from "@/lib/content"
import { lockScroll, unlockScroll } from "@/lib/scroll-lock"

const GLIDE = [0.16, 1, 0.3, 1] as const
const DURATION = 1900
const COLORS = ["#c5b0f4", "#dceeb1", "#f3c9b6", "#c8e6cd", "#efd4d4"]

/**
 * Runs once per session. Five pastel squares pop in one after another under
 * the name while a count runs to 100, then the sheet lifts away. The count is
 * wall-clock driven, so a throttled tab slows the frames but never stalls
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
            }, 450)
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
                    className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-white px-6"
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.9, ease: GLIDE }}
                >
                    <div className="flex gap-3" aria-hidden="true">
                        {COLORS.map((c, i) => (
                            <motion.span
                                key={c}
                                className="h-9 w-9 rounded-[8px] md:h-12 md:w-12 md:rounded-[12px]"
                                style={{ backgroundColor: c }}
                                initial={{ scale: 0, rotate: -20 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ duration: 0.7, delay: 0.1 + i * 0.16, ease: GLIDE }}
                            />
                        ))}
                    </div>

                    <motion.p
                        className="mt-10 text-[clamp(1.75rem,4vw,3rem)] font-[340] leading-none tracking-[-0.02em] text-black"
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.2, ease: GLIDE }}
                    >
                        {profile.name}
                    </motion.p>

                    <p className="mt-4 font-mono text-xs tabular-nums tracking-[0.05em] text-black">
                        {String(count).padStart(3, "0")}
                    </p>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
