"use client"

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion"
import Link from "next/link"
import { useEffect, useState } from "react"
import { navLinks, profile } from "@/lib/content"
import { lockScroll, unlockScroll } from "@/lib/scroll-lock"
import { SkinToggle } from "@/components/skin-toggle"

const GLIDE = [0.16, 1, 0.3, 1] as const
const sectionIds = navLinks.map((l) => l.href.replace("#", ""))

/**
 * Three things on a transparent bar: MENU on the left, the wordmark centred,
 * the way out on the right. Nothing else. The menu is a full-screen sheet at
 * every width — there is no second, desktop-only navigation to maintain.
 */
export function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [hidden, setHidden] = useState(false)
    const [open, setOpen] = useState(false)
    const [activeId, setActiveId] = useState("home")
    const { scrollY } = useScroll()

    useMotionValueEvent(scrollY, "change", (y) => {
        const prev = scrollY.getPrevious() ?? 0
        setScrolled(y > 40)
        setHidden(y > 320 && y > prev)
    })

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
                if (visible) setActiveId(visible.target.id)
            },
            { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
        )
        sectionIds.forEach((id) => {
            const el = document.getElementById(id)
            if (el) observer.observe(el)
        })
        return () => observer.disconnect()
    }, [])

    useEffect(() => {
        if (open) lockScroll()
        else unlockScroll()
        return () => unlockScroll()
    }, [open])

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [])

    const label = "font-mono text-xs uppercase tracking-[0.2em] text-fg"

    return (
        <>
            <motion.header
                className="fixed inset-x-0 top-0 z-[100]"
                animate={{ y: hidden && !open ? -80 : 0 }}
                transition={{ duration: 0.6, ease: GLIDE }}
            >
                <nav
                    className={`relative grid h-14 grid-cols-[1fr_auto_1fr] items-center px-5 transition-colors duration-700 md:h-16 md:px-10 ${
                        scrolled && !open
                            ? "border-b border-fg/15 bg-bg/80 backdrop-blur-md"
                            : "border-b border-transparent"
                    }`}
                >
                    <button
                        onClick={() => setOpen((v) => !v)}
                        aria-expanded={open}
                        aria-label={open ? "Close menu" : "Open menu"}
                        className={`${label} justify-self-start transition-opacity hover:opacity-60`}
                    >
                        {open ? "Close" : "Menu"}
                    </button>

                    <Link
                        href="#home"
                        onClick={() => setOpen(false)}
                        aria-label="Back to top"
                        className="font-display text-sm uppercase tracking-[0.43em] text-fg md:text-[0.9375rem]"
                    >
                        {profile.name}
                    </Link>

                    <div className="flex items-center gap-5 justify-self-end md:gap-7">
                        <Link
                            href="#contact"
                            onClick={() => setOpen(false)}
                            className={`${label} transition-opacity hover:opacity-60`}
                        >
                            Contact
                        </Link>
                        <SkinToggle />
                    </div>
                </nav>
            </motion.header>

            <MenuSheet open={open} onClose={() => setOpen(false)} activeId={activeId} />
        </>
    )
}

/* ------------------------------------------------------------------ */

function MenuSheet({
    open,
    onClose,
    activeId,
}: {
    open: boolean
    onClose: () => void
    activeId: string
}) {
    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-[95] flex flex-col justify-between bg-bg px-6 pb-10 pt-28 md:px-10"
                    initial={{ clipPath: "inset(0 0 100% 0)" }}
                    animate={{ clipPath: "inset(0 0 0% 0)" }}
                    exit={{ clipPath: "inset(0 0 100% 0)" }}
                    transition={{ duration: 0.9, ease: GLIDE }}
                >
                    <nav className="group/menu flex flex-col">
                        {navLinks.map((link, i) => {
                            const id = link.href.replace("#", "")
                            return (
                                <div key={link.name} className="line-clip">
                                    <motion.div
                                        initial={{ y: "110%" }}
                                        animate={{ y: "0%" }}
                                        exit={{ y: "110%" }}
                                        transition={{
                                            duration: 0.9,
                                            ease: GLIDE,
                                            delay: open ? 0.18 + i * 0.06 : 0,
                                        }}
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={onClose}
                                            className="group/link flex items-baseline gap-5 py-1.5 transition-opacity duration-500 group-hover/menu:opacity-35 hover:!opacity-100 md:gap-8"
                                        >
                                            <span className="eyebrow w-8 shrink-0">
                                                {String(i + 1).padStart(2, "0")}
                                            </span>
                                            <span
                                                className={`font-display text-[clamp(2.25rem,7.5vw,5.5rem)] font-light uppercase leading-[1.05] tracking-[0.06em] transition-[letter-spacing] duration-700 ease-glide group-hover/link:tracking-[0.11em] ${
                                                    activeId === id ? "text-fg" : "text-fg"
                                                }`}
                                            >
                                                {link.name}
                                            </span>
                                        </Link>
                                    </motion.div>
                                </div>
                            )
                        })}
                    </nav>

                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.7, delay: 0.5, ease: GLIDE }}
                        className="flex flex-col gap-6 border-t border-fg/15 pt-6 md:flex-row md:items-end md:justify-between"
                    >
                        <div className="flex flex-col gap-2">
                            <span className="eyebrow">{profile.location}</span>
                            <a href={`mailto:${profile.email}`} className="text-lg text-fg">
                                {profile.email}
                            </a>
                        </div>
                        <div className="flex gap-8">
                            <a
                                href={profile.linkedin}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="eyebrow !text-fg link-underline"
                            >
                                LinkedIn
                            </a>
                            <a
                                href={profile.github}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="eyebrow !text-fg link-underline"
                            >
                                GitHub
                            </a>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
