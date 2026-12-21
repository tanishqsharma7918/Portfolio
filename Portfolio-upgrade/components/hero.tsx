"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"
import { ArrowUpRight } from "lucide-react"
import { profile } from "@/lib/content"
import { GlideLink } from "@/components/ui/glide-button"
import { Scramble } from "@/components/ui/scramble"
import { MissionClock } from "@/components/ui/mission-clock"
import { AppleHero } from "@/components/hero-apple"
import { useSkin } from "@/lib/skin"

const GLIDE = [0.16, 1, 0.3, 1] as const

/**
 * One photograph, one name, one button. The portrait is graded to the black
 * of the page and sits below the name; the telemetry at the foot is the only
 * nod to mission control.
 */
export function Hero() {
    return useSkin() === "apple" ? <AppleHero /> : <BugattiHero />
}

function BugattiHero() {
    const ref = useRef<HTMLElement | null>(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    })

    const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"])
    const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.1])
    const textY = useTransform(scrollYProgress, [0, 1], [0, 120])
    const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

    return (
        <section
            id="home"
            ref={ref}
            className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
        >
            {/* Photograph: drifts slower than the page and settles in from a
                slow push-in on load. */}
            <motion.div
                aria-hidden="true"
                style={{ y: photoY, scale: photoScale }}
                className="absolute inset-x-0 bottom-0 -z-10 mx-auto h-[88svh] w-[min(100%,70svh)]"
            >
                <motion.div
                    className="absolute inset-0"
                    style={{
                        WebkitMaskImage:
                            "linear-gradient(to right, transparent, #000 24%, #000 76%, transparent)",
                        maskImage:
                            "linear-gradient(to right, transparent, #000 24%, #000 76%, transparent)",
                    }}
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 3, ease: GLIDE }}
                >
                    <Image
                        src={profile.photo}
                        alt=""
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover object-[50%_8%]"
                        style={{ filter: "grayscale(1) contrast(1.12) brightness(0.7)" }}
                    />
                </motion.div>
                <div className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-bg via-bg/60 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-bg via-bg/60 to-transparent" />
            </motion.div>

            <motion.div
                style={{ y: textY, opacity: textOpacity }}
                className="shell flex flex-1 flex-col items-center pt-28 text-center md:pt-32"
            >
                <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.2, delay: 0.4 }}
                    className="eyebrow !text-fg"
                >
                    <Scramble text={profile.status} delay={600} hold />
                </motion.span>

                <h1 aria-label={profile.name} className="mt-6 select-none md:mt-8">
                    <motion.span
                        aria-hidden="true"
                        className="text-display flex flex-wrap justify-center"
                        initial={{ letterSpacing: "0.42em" }}
                        animate={{ letterSpacing: "0.06em" }}
                        transition={{ duration: 3, delay: 0.2, ease: GLIDE }}
                    >
                        {profile.name.split("").map((ch, i) => (
                            <motion.span
                                key={i}
                                className="inline-block whitespace-pre"
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1.6, delay: 0.3 + i * 0.07, ease: GLIDE }}
                            >
                                {ch}
                            </motion.span>
                        ))}
                    </motion.span>
                </h1>

                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.4, delay: 1.5, ease: GLIDE }}
                    className="eyebrow mt-6 !text-fg/80"
                >
                    {profile.role} <span className="mx-2 text-fg/40">/</span> {profile.shortLocation}
                </motion.p>
            </motion.div>

            {/* Foot of the hero: line left, button centre, callout right */}
            <div className="shell relative pb-8 md:pb-10">
                <div className="grid items-end gap-8 md:grid-cols-3">
                    <motion.p
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, delay: 1.7, ease: GLIDE }}
                        className="hidden max-w-xs text-lg italic leading-snug text-fg/80 md:block"
                    >
                        {profile.tagline}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, delay: 1.85, ease: GLIDE }}
                        className="flex justify-center"
                    >
                        <GlideLink href="#work" variant="solid" label="Browse">
                            Selected work
                        </GlideLink>
                    </motion.div>

                    <motion.aside
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, delay: 2, ease: GLIDE }}
                        className="panel hidden w-full max-w-xs flex-col gap-3 p-4 md:ml-auto md:flex"
                    >
                        <span className="eyebrow">Open to new roles</span>
                        <p className="text-base leading-snug text-fg/90">
                            Building with LLMs, retrieval or text-to-SQL? Let&apos;s talk.
                        </p>
                        <Link
                            href="#contact"
                            className="eyebrow group flex items-center justify-between !text-fg"
                        >
                            Get in touch
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 ease-glide group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                    </motion.aside>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.2, delay: 2.2 }}
                    className="mt-10 flex items-center justify-between border-t border-fg/15 pt-5"
                >
                    <MissionClock className="eyebrow tabular-nums" />
                    <Link
                        href="#about"
                        aria-label="Scroll to about"
                        className="group flex items-center gap-4"
                    >
                        <span className="eyebrow transition-colors group-hover:text-fg">Scroll</span>
                        <span className="relative h-8 w-px overflow-hidden bg-fg/15">
                            <span className="animate-cue absolute inset-0 bg-fg" />
                        </span>
                    </Link>
                    <span className="eyebrow hidden sm:block">26.85° N / 80.95° E</span>
                </motion.div>
            </div>
        </section>
    )
}
