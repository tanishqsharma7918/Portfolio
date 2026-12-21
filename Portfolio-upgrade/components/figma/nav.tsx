"use client"

import { AnimatePresence, motion } from "framer-motion"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useMotionValueEvent, useScroll } from "framer-motion"
import { navLinks, profile } from "@/lib/content"
import { lockScroll, unlockScroll } from "@/lib/scroll-lock"
import { SkinToggle } from "@/components/skin-toggle"

const GLIDE = [0.16, 1, 0.3, 1] as const
const links = navLinks.filter((l) => l.href !== "#home")
const sectionIds = navLinks.map((l) => l.href.replace("#", ""))
const DOTS = ["bg-lilac", "bg-lime", "bg-coral", "bg-mint"]

/** White bar, name on the left, sections in the middle, one black pill on the
 *  right. Below the desktop breakpoint the middle collapses into a sheet. */
export function FigmaNav() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)
    const [activeId, setActiveId] = useState("home")
    const { scrollY } = useScroll()

    useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24))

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

    return (
        <>
            <header
                className={`fixed inset-x-0 top-0 z-[100] transition-colors duration-500 ${
                    scrolled && !open ? "bg-white/85 backdrop-blur-md" : "bg-white"
                }`}
            >
                <nav
                    className={`mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 md:px-8 ${
                        scrolled && !open ? "shadow-[0_1px_0_rgba(0,0,0,0.08)]" : ""
                    }`}
                >
                    <Link
                        href="#home"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 whitespace-nowrap text-[1.0625rem] font-[540]"
                        aria-label="Back to top"
                    >
                        <span className="grid grid-cols-2 gap-[3px]" aria-hidden="true">
                            {DOTS.map((c) => (
                                <i key={c} className={`h-2.5 w-2.5 rounded-full ${c}`} />
                            ))}
                        </span>
                        {profile.name}
                    </Link>

                    <div className="hidden items-center gap-1 lg:flex">
                        {links.map((link) => {
                            const id = link.href.replace("#", "")
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={`rounded-full px-4 py-2 text-base font-[430] transition-colors duration-300 hover:bg-[#f7f7f5] ${
                                        activeId === id ? "bg-[#f7f7f5]" : ""
                                    }`}
                                >
                                    {link.name}
                                </Link>
                            )
                        })}
                    </div>

                    <div className="flex items-center gap-3">
                        <SkinToggle />
                        <Link href="#contact" className="f-btn !py-2 max-sm:!hidden">
                            Contact
                        </Link>
                        <button
                            onClick={() => setOpen((v) => !v)}
                            aria-expanded={open}
                            aria-label={open ? "Close menu" : "Open menu"}
                            className="f-btn-2 !py-2 lg:hidden"
                        >
                            {open ? "Close" : "Menu"}
                        </button>
                    </div>
                </nav>
            </header>

            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 z-[95] flex flex-col justify-between bg-white px-5 pb-10 pt-24"
                        initial={{ clipPath: "inset(0 0 100% 0)" }}
                        animate={{ clipPath: "inset(0 0 0% 0)" }}
                        exit={{ clipPath: "inset(0 0 100% 0)" }}
                        transition={{ duration: 0.8, ease: GLIDE }}
                    >
                        <nav className="flex flex-col">
                            {navLinks.map((link, i) => (
                                <div key={link.name} className="line-clip">
                                    <motion.div
                                        initial={{ y: "110%" }}
                                        animate={{ y: "0%" }}
                                        exit={{ y: "110%" }}
                                        transition={{ duration: 0.8, ease: GLIDE, delay: 0.12 + i * 0.05 }}
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={() => setOpen(false)}
                                            className="flex items-center gap-4 py-1.5 text-[clamp(2.5rem,11vw,4rem)] font-[340] leading-[1.05] tracking-[-0.02em]"
                                        >
                                            <i
                                                className={`h-4 w-4 rounded-full ${DOTS[i % DOTS.length]}`}
                                                aria-hidden="true"
                                            />
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                </div>
                            ))}
                        </nav>
                        <div className="flex flex-col gap-3">
                            <a href={`mailto:${profile.email}`} className="f-sub">
                                {profile.email}
                            </a>
                            <p className="f-eyebrow">{profile.location}</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
