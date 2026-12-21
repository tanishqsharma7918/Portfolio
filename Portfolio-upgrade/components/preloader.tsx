"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"
import { profile } from "@/lib/content"
import { lockScroll, unlockScroll } from "@/lib/scroll-lock"
import { useSkin } from "@/lib/skin"

const GLIDE = [0.16, 1, 0.3, 1] as const
const DURATION = 1900

/**
 * Runs once per session: the name in capitals, a count to 100, and a stripe
 * that fills left to right underneath, then the sheet lifts away. The count is
 * wall-clock driven, so a throttled tab slows the frames but never stalls
 * the wait.
 */
export function Preloader() {
    const apple = useSkin() === "apple"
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
                    className={`fixed inset-0 z-[200] flex flex-col items-center justify-center px-6 ${
                        apple ? "bg-white" : "bg-black"
                    }`}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.9, ease: GLIDE }}
                >
                    {apple ? (
                        <motion.p
                            className="text-[clamp(2rem,6vw,4rem)] font-semibold leading-none text-[#1d1d1f]"
                            style={{ letterSpacing: "-0.02em" }}
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, ease: GLIDE }}
                        >
                            {profile.name}
                        </motion.p>
                    ) : (
                        <motion.p
                            className="font-display text-[clamp(2rem,6vw,4.5rem)] uppercase leading-none tracking-[2px] text-white"
                            initial={{ opacity: 0, y: 18, letterSpacing: "12px" }}
                            animate={{ opacity: 1, y: 0, letterSpacing: "2px" }}
                            transition={{ duration: 1.4, ease: GLIDE }}
                        >
                            {profile.name}
                        </motion.p>
                    )}

                    {apple ? (
                        <div className="mt-8 h-[3px] w-48 overflow-hidden rounded-full bg-[#e8e8ed] md:w-64">
                            <div
                                className="h-full origin-left rounded-full bg-[#0071e3]"
                                style={{ width: "100%", transform: `scaleX(${count / 100})` }}
                            />
                        </div>
                    ) : (
                        <div className="mt-8 h-1 w-48 overflow-hidden bg-[#262626] md:w-72">
                            <div
                                className="m-stripe h-full origin-left"
                                style={{ width: "100%", transform: `scaleX(${count / 100})` }}
                            />
                        </div>
                    )}

                    <p
                        className={`mt-4 text-xs tabular-nums ${
                            apple ? "text-[#6e6e73]" : "m-label text-[#7e7e7e]"
                        }`}
                    >
                        {String(count).padStart(3, "0")}
                    </p>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
