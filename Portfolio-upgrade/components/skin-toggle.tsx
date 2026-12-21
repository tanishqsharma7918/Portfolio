"use client"

import { motion } from "framer-motion"
import { useRef } from "react"
import { flushSync } from "react-dom"
import { applySkin, useSkin } from "@/lib/skin"

type Transition = { ready: Promise<void> }
type WithTransitions = { startViewTransition?: (cb: () => void) => Transition }

/**
 * A small round button with a half-filled disc on it: the universal sign for
 * "change the colours", with no label. Pressing it swaps the whole look, and
 * where the browser supports view transitions the new look spreads out from
 * the button as a widening circle.
 */
export function SkinToggle() {
    const skin = useSkin()
    const ref = useRef<HTMLButtonElement | null>(null)

    function toggle() {
        const next = skin === "apple" ? "bugatti" : "apple"
        const swap = () => {
            flushSync(() => applySkin(next))
            window.scrollTo(0, 0)
        }

        const doc = document as unknown as WithTransitions
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (!doc.startViewTransition || reduced || !ref.current) {
            swap()
            return
        }

        const r = ref.current.getBoundingClientRect()
        const x = r.left + r.width / 2
        const y = r.top + r.height / 2
        const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

        doc.startViewTransition(swap).ready.then(() => {
            document.documentElement.animate(
                {
                    clipPath: [
                        `circle(0px at ${x}px ${y}px)`,
                        `circle(${radius}px at ${x}px ${y}px)`,
                    ],
                },
                {
                    duration: 1100,
                    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                    pseudoElement: "::view-transition-new(root)",
                }
            )
        })
    }

    return (
        <button
            ref={ref}
            onClick={toggle}
            aria-label="Change colours"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-fg/40 text-fg transition-colors duration-500 hover:border-fg"
        >
            <motion.svg
                viewBox="0 0 20 20"
                className="h-4 w-4"
                animate={{ rotate: skin === "apple" ? 180 : 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden="true"
            >
                <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor" />
            </motion.svg>
        </button>
    )
}
