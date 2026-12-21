"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

const GLIDE = [0.16, 1, 0.3, 1] as const

/** A hairline that draws itself left to right when it scrolls into view. */
export function DrawLine({
    className,
    delay = 0,
}: {
    className?: string
    delay?: number
}) {
    return (
        <motion.span
            aria-hidden="true"
            className={cn("block h-px w-full origin-left bg-fg/25", className)}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-6% 0px" }}
            transition={{ duration: 1.5, delay, ease: GLIDE }}
        />
    )
}
