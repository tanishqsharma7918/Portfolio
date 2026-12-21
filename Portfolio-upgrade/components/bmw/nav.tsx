"use client"

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion"
import Link from "next/link"
import { useEffect, useState } from "react"
import { navLinks, profile } from "@/lib/content"
import { lockScroll, unlockScroll } from "@/lib/scroll-lock"
import { SkinToggle } from "@/components/skin-toggle"

const GLIDE = [0.16, 1, 0.3, 1] as const
const links = navLinks.filter((l) => l.href !== "#home")
const sectionIds = navLinks.map((l) => l.href.replace("#", ""))

/** A 64px black bar: name left, sections centre, the way out on the right. */
export function BmwNav() {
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
                    scrolled || open ? "bg-black" : "bg-gradient-to-b from-black/80 to-transparent"
                }`}
            >
                <nav
                    className={`mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10 ${
                        scrolled && !open ? "border-b border-[#3c3c3c]" : "border-b border-transparent"
                    }`}
                >
                    <Link
                        href="#home"
                        onClick={() => setOpen(false)}
                        aria-label="Back to top"
                        className="whitespace-nowrap font-display text-xl uppercase tracking-[2px] text-white"
                    >
                        {profile.name}
                    </Link>

                    <div className="hidden items-center gap-9 lg:flex">
                        {links.map((link) => {
                            const id = link.href.replace("#", "")
                            const active = activeId === id
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={`relative py-5 text-[0.9375rem] font-[500] tracking-[0.5px] transition-colors duration-300 hover:text-white ${
                                        active ? "text-white" : "text-[#bbb]"
                                    }`}
                                >
                                    {link.name}
                                    <span
                                        className={`absolute inset-x-0 bottom-3 h-[2px] origin-left bg-white transition-transform duration-500 ease-glide ${
                                            active ? "scale-x-100" : "scale-x-0"
                                        }`}
                                    />
                                </Link>
                            )
                        })}
                    </div>

                    <div className="flex items-center gap-4">
                        <SkinToggle />
                        <Link href="#contact" className="m-btn !h-10 !px-6 max-sm:hidden">
                            Contact
                        </Link>
                        <button
                            onClick={() => setOpen((v) => !v)}
                            aria-expanded={open}
                            aria-label={open ? "Close menu" : "Open menu"}
                            className="m-btn !h-10 !px-5 lg:hidden"
                        >
                            {open ? "Close" : "Menu"}
                        </button>
                    </div>
                </nav>
            </header>

            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 z-[95] flex flex-col justify-between bg-black px-5 pb-10 pt-24"
                        initial={{ clipPath: "inset(0 0 100% 0)" }}
                        animate={{ clipPath: "inset(0 0 0% 0)" }}
                        exit={{ clipPath: "inset(0 0 100% 0)" }}
                        transition={{ duration: 0.8, ease: GLIDE }}
                    >
                        <nav className="flex flex-col">
                            {navLinks.map((link, i) => (
                                <div key={link.name} className="line-clip border-b border-[#3c3c3c]">
                                    <motion.div
                                        initial={{ y: "110%" }}
                                        animate={{ y: "0%" }}
                                        exit={{ y: "110%" }}
                                        transition={{ duration: 0.8, ease: GLIDE, delay: 0.12 + i * 0.05 }}
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={() => setOpen(false)}
                                            className="flex items-baseline gap-4 py-3 font-display text-[clamp(2.5rem,11vw,4rem)] uppercase leading-none tracking-[2px] text-white"
                                        >
                                            <span className="m-label w-7 text-[#7e7e7e]">
                                                {String(i + 1).padStart(2, "0")}
                                            </span>
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                </div>
                            ))}
                        </nav>
                        <div className="flex flex-col gap-3">
                            <span className="m-stripe w-24" />
                            <a href={`mailto:${profile.email}`} className="text-xl text-white">
                                {profile.email}
                            </a>
                            <p className="m-label text-[#7e7e7e]">{profile.location}</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
