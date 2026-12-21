"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

const GLIDE = [0.16, 1, 0.3, 1] as const

/** The tricolour stripe, drawn left to right when it scrolls into view. */
export function Stripe({
    className,
    delay = 0,
}: {
    className?: string
    delay?: number
}) {
    return (
        <motion.span
            aria-hidden="true"
            className={cn("m-stripe origin-left", className)}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-4% 0px" }}
            transition={{ duration: 1.4, delay, ease: GLIDE }}
        />
    )
}
