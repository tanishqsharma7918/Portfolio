"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { profile } from "@/lib/content"

const GLIDE = [0.16, 1, 0.3, 1] as const

/**
 * A white page with one loud composition on it: a lilac panel holding the
 * portrait, with named cursors drifting around it the way collaborators do in
 * a shared file, and two smaller panels beside it.
 */
export function FigmaHero() {
    return (
        <section id="home" className="mx-auto max-w-[1280px] px-4 pb-6 pt-28 md:px-8 md:pt-36">
            <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.1, ease: GLIDE }}
                className="f-eyebrow"
            >
                {profile.role} · {profile.shortLocation}
            </motion.p>

            <h1 className="f-display mt-5 max-w-[15ch] text-balance">
                {profile.tagline.split(" ").map((word, i) => (
                    <span key={i} className="mr-[0.22em] -mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
                        <motion.span
                            className="inline-block"
                            initial={{ y: "110%" }}
                            animate={{ y: "0%" }}
                            transition={{ duration: 1.1, delay: 0.15 + i * 0.05, ease: GLIDE }}
                        >
                            {word}
                        </motion.span>
                    </span>
                ))}
            </h1>

            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.7, ease: GLIDE }}
                className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
            >
                <p className="f-lead max-w-xl">
                    Hi, I&apos;m {profile.firstName}. I build production LLM systems — agentic
                    pipelines, text-to-SQL engines and retrieval that hold up under real traffic and
                    real cost.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                    <Link href="#work" className="f-btn">
                        View selected work
                        <ArrowUpRight className="h-5 w-5" />
                    </Link>
                    <Link href="#contact" className="f-btn-2">
                        Get in touch
                    </Link>
                </div>
            </motion.div>

            <div className="mt-14 grid gap-4 md:grid-cols-12 md:grid-rows-2">
                {/* Portrait panel */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 40 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 0.5, ease: GLIDE }}
                    className="relative min-h-[460px] overflow-hidden rounded-[24px] bg-lilac md:col-span-7 md:row-span-2 md:min-h-[600px]"
                >
                    <div className="absolute inset-x-[14%] bottom-0 top-[9%] overflow-hidden rounded-t-[20px] rounded-b-none bg-white md:inset-x-[20%]">
                        <Image
                            src="/profile-rooftop.webp"
                            alt={`${profile.name}, outdoors`}
                            fill
                            priority
                            sizes="(min-width: 768px) 30vw, 70vw"
                            className="object-cover"
                            style={{ objectPosition: "50% 44%" }}
                        />
                    </div>

                    <Cursor label="LLM agents" color="#ff3d8b" className="left-[5%] top-[18%]" delay={0} />
                    <Cursor label="RAG" color="#1abcfe" className="right-[6%] top-[34%]" delay={1.2} dark />
                    <Cursor label="Text-to-SQL" color="#0acf83" className="left-[8%] bottom-[16%]" delay={2.1} dark />
                </motion.div>

                {/* Status panel */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 40 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 0.65, ease: GLIDE }}
                    className="flex min-h-[260px] flex-col justify-between rounded-[24px] bg-lime p-7 md:col-span-5 md:p-9"
                >
                    <span className="f-eyebrow flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inset-0 rounded-full bg-[#1ea64a]" />
                            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#1ea64a]" />
                        </span>
                        Status
                    </span>
                    <p className="f-h2 !text-[clamp(2rem,3.4vw,3rem)]">{profile.status}.</p>
                </motion.div>

                {/* Local time panel */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 40 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 0.8, ease: GLIDE }}
                    className="flex min-h-[260px] flex-col justify-between rounded-[24px] bg-coral p-7 md:col-span-5 md:p-9"
                >
                    <span className="f-eyebrow">Local time · {profile.shortLocation}</span>
                    <LocalTime />
                </motion.div>
            </div>
        </section>
    )
}

/* ------------------------------------------------------------------ */

function LocalTime() {
    const [time, setTime] = useState("--:--")

    useEffect(() => {
        const fmt = new Intl.DateTimeFormat("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
            timeZone: profile.timezone,
        })
        const tick = () => setTime(fmt.format(new Date()))
        tick()
        const id = window.setInterval(tick, 10000)
        return () => window.clearInterval(id)
    }, [])

    return (
        <p className="f-display tabular-nums" suppressHydrationWarning>
            {time}
            <span className="ml-3 text-[0.3em] font-[480] tracking-normal">IST</span>
        </p>
    )
}

/** A collaborator's pointer and its name tag, drifting on its own loop. */
function Cursor({
    label,
    color,
    className,
    delay,
    dark,
}: {
    label: string
    color: string
    className: string
    delay: number
    dark?: boolean
}) {
    return (
        <motion.div
            aria-hidden="true"
            className={`pointer-events-none absolute z-10 ${className}`}
            animate={{ x: [0, 14, -8, 0], y: [0, -12, 10, 0] }}
            transition={{ duration: 7, delay, repeat: Infinity, ease: "easeInOut" }}
        >
            <svg width="20" height="24" viewBox="0 0 20 24" className="drop-shadow-sm">
                <path d="M1.5 1.5 18 11l-7.2 1.8L7.4 21z" fill={color} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
            <span
                className={`ml-4 -mt-1 inline-block rounded-full px-3 py-1 text-sm font-[480] ${
                    dark ? "text-black" : "text-white"
                }`}
                style={{ backgroundColor: color }}
            >
                {label}
            </span>
        </motion.div>
    )
}
