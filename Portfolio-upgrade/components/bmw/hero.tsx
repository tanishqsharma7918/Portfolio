"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"
import { ArrowRight } from "lucide-react"
import { profile } from "@/lib/content"
import { MissionClock } from "@/components/ui/mission-clock"

const GLIDE = [0.16, 1, 0.3, 1] as const
const LINES = ["AI systems that", "answer in one", "second, not thirty."]

/**
 * A black band with the photograph filling its right side and fading into the
 * page, and a left-aligned headline over the dark half. The picture pushes in
 * slowly on load and drifts against the scroll.
 */
export function BmwHero() {
    const ref = useRef<HTMLElement | null>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
    const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"])
    const textY = useTransform(scrollYProgress, [0, 1], [0, 90])
    const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

    return (
        <section id="home" ref={ref} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-black">
            <motion.div
                aria-hidden="true"
                style={{ y: photoY }}
                className="absolute inset-y-0 right-0 -z-10 w-full md:w-[60%]"
            >
                <motion.div
                    className="absolute inset-0"
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 2.6, ease: GLIDE }}
                >
                    <Image
                        src="/profile-rooftop.webp"
                        alt=""
                        fill
                        priority
                        sizes="(min-width: 768px) 60vw, 100vw"
                        className="object-cover"
                        style={{
                            objectPosition: "50% 36%",
                            filter: "contrast(1.08) brightness(0.8) saturate(0.9)",
                        }}
                    />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/55 to-transparent md:via-black/25" />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/60 to-transparent" />
                <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/80 to-transparent" />
            </motion.div>

            <motion.div
                style={{ y: textY, opacity: textOpacity }}
                className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pb-20 pt-32 md:px-10 md:pb-24"
            >
                <motion.p
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.3, ease: GLIDE }}
                    className="m-label flex items-center gap-4 text-white"
                >
                    <span className="m-stripe w-10" />
                    {profile.role} <span className="text-[#7e7e7e]">/</span> {profile.shortLocation}
                </motion.p>

                <h1 className="m-h1 mt-7 !text-[clamp(2.75rem,7vw,6.25rem)]" aria-label={profile.tagline}>
                    {LINES.map((line, i) => (
                        <span key={line} className="line-clip" aria-hidden="true">
                            <motion.span
                                className="block"
                                initial={{ y: "112%" }}
                                animate={{ y: "0%" }}
                                transition={{ duration: 1.2, delay: 0.35 + i * 0.12, ease: GLIDE }}
                            >
                                {line}
                            </motion.span>
                        </span>
                    ))}
                </h1>

                <motion.span
                    aria-hidden="true"
                    className="m-stripe mt-8 w-32 origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.3, delay: 1, ease: GLIDE }}
                />

                <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1.05, ease: GLIDE }}
                    className="m-lead mt-7 max-w-xl"
                >
                    Hi, I&apos;m {profile.firstName}. I build production LLM systems — agentic pipelines,
                    text-to-SQL engines and retrieval that hold up under real traffic and real cost.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1.2, ease: GLIDE }}
                    className="mt-9 flex flex-wrap items-center gap-4"
                >
                    <Link href="#work" className="m-btn">
                        View selected work
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link href="#contact" className="m-link group">
                        Get in touch
                        <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-glide group-hover:translate-x-1" />
                    </Link>
                </motion.div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.6 }}
                className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-[#3c3c3c] px-5 py-4 md:px-10"
            >
                <span className="m-label flex items-center gap-3 text-white">
                    <span className="relative flex h-2 w-2">
                        <span className="absolute inset-0 rounded-full bg-[#0fa336]" />
                        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#0fa336]" />
                    </span>
                    {profile.status}
                </span>
                <MissionClock className="m-label hidden tabular-nums text-[#7e7e7e] sm:block" />
                <Link href="#about" className="m-label text-[#7e7e7e] transition-colors hover:text-white">
                    Scroll ↓
                </Link>
            </motion.div>
        </section>
    )
}
