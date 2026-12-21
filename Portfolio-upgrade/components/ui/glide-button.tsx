"use client"

import Link from "next/link"
import { forwardRef, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import { Magnetic } from "./magnetic"

type Variant = "solid" | "outline" | "ghost"

const base =
    "group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full border-2 " +
    "px-8 py-4 font-display text-[0.8125rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-500 ease-glide " +
    "disabled:pointer-events-none disabled:opacity-50"

// Ghost pills only: an outline that floods with the ink colour on hover.
const variants: Record<Variant, string> = {
    solid: "border-fg text-fg",
    outline: "border-fg/35 text-fg hover:border-fg",
    ghost: "border-transparent text-fg",
}

/**
 * The fill sweeps up from the bottom on hover and, critically, sweeps
 * *out through the top* on leave — so the motion never reverses, which is
 * what makes it read as expensive rather than as a hover state.
 */
function Fill() {
    return (
        <span
            aria-hidden="true"
            className="absolute inset-0 -z-0 translate-y-full bg-fg transition-transform duration-700 ease-glide group-hover/btn:translate-y-0"
        />
    )
}

export const GlideButton = forwardRef<
    HTMLButtonElement,
    React.ButtonHTMLAttributes<HTMLButtonElement> & {
        variant?: Variant
        magnetic?: boolean
        children: ReactNode
    }
>(function GlideButton(
    { variant = "solid", magnetic = true, className, children, ...props },
    ref
) {
    const inner = (
        <button ref={ref} className={cn(base, variants[variant], className)} {...props}>
            <Fill />
            <span
                className={cn(
                    "relative z-10 flex items-center gap-2.5 transition-colors duration-500 ease-glide",
                    "group-hover/btn:text-bg"
                )}
            >
                {children}
            </span>
        </button>
    )
    return magnetic ? <Magnetic className="inline-block">{inner}</Magnetic> : inner
})

export function GlideLink({
    href,
    variant = "outline",
    magnetic = true,
    className,
    children,
    external,
    label,
}: {
    href: string
    variant?: Variant
    magnetic?: boolean
    className?: string
    children: ReactNode
    external?: boolean
    label?: string
}) {
    const inner = (
        <Link
            href={href}
            data-cursor-label={label}
            {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
            className={cn(base, variants[variant], className)}
        >
            <Fill />
            <span
                className={cn(
                    "relative z-10 flex items-center gap-2.5 transition-colors duration-500 ease-glide",
                    "group-hover/btn:text-bg"
                )}
            >
                {children}
            </span>
        </Link>
    )
    return magnetic ? <Magnetic className="inline-block">{inner}</Magnetic> : inner
}
