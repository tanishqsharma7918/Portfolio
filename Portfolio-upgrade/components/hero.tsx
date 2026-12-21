"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { profile } from "@/lib/content"
import { GlideLink } from "@/components/ui/glide-button"
import { Scramble } from "@/components/ui/scramble"
import { MissionClock } from "@/components/ui/mission-clock"

const GLIDE = [0.16, 1, 0.3, 1] as const

export function Hero() {
    const ref = useRef<HTMLElement | null>(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    })

    // The name drifts slower than the page and fades, the telemetry lifts
    // away faster, and the planet's edge climbs — three speeds, so the hero
    // reads as depth rather than as a single sliding layer.
    const nameY = useTransform(scrollYProgress, [0, 1], [0, 200])
    const nameOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])
    const metaY = useTransform(scrollYProgress, [0, 1], [0, 90])
    const limbY = useTransform(scrollYProgress, [0, 1], [0, -180])
    const limbScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])

    return (
        <section
            id="home"
            ref={ref}
            className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-8 pt-32 md:pb-10"
        >
            {/* The planet's limb. A dark disc with a bright rim, mostly below
                the fold, so only the glowing edge shows. */}
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[48vh]"
                style={{
                    y: limbY,
                    scale: limbScale,
                    WebkitMaskImage: "linear-gradient(to bottom, #000 55%, transparent 100%)",
                    maskImage: "linear-gradient(to bottom, #000 55%, transparent 100%)",
                }}
            >
                <motion.div
                    className="absolute left-1/2 top-[20%] aspect-square w-[175vw] -translate-x-1/2 rounded-full"
                    initial={{ opacity: 0, y: 80 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 2.4, delay: 0.2, ease: GLIDE }}
                    style={{
                        background:
                            "radial-gradient(closest-side, rgb(var(--bg) / 0.94) 86%, rgb(var(--horizon) / 0.35) 95%, rgb(var(--horizon) / var(--horizon-o)) 99.3%, transparent 100%)",
                        boxShadow: "0 -10px 130px rgb(var(--horizon) / 0.4)",
                    }}
                />
            </motion.div>

            <motion.div style={{ opacity: nameOpacity }} className="shell relative z-10">
                <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-3 md:mb-10">
                    <span className="flex items-center gap-3">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inset-0 rounded-full bg-emerald-400" />
                            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-emerald-400" />
                        </span>
                        <span className="eyebrow !text-fg">
                            <Scramble text={profile.status} delay={500} hold />
                        </span>
                    </span>
                    <span aria-hidden="true" className="hidden h-px w-14 bg-fg/25 md:block" />
                    <span className="eyebrow">
                        <Scramble text={profile.role} delay={800} hold />
                    </span>
                </div>

                <motion.h1
                    style={{ y: nameY }}
                    aria-label={profile.name}
                    className="select-none"
                >
                    <NameLine text={profile.firstName} delay={0.2} />
                    <NameLine text={profile.lastName} delay={0.38} />
                </motion.h1>

                <motion.div
                    style={{ y: metaY }}
                    className="mt-10 grid gap-10 md:mt-14 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-end md:gap-16"
                >
                    <div>
                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 1.0, ease: GLIDE }}
                            className="max-w-xl text-pretty text-lg leading-relaxed text-fg/80 md:text-xl"
                        >
                            {profile.tagline}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 1.15, ease: GLIDE }}
                            className="mt-9 flex flex-wrap items-center gap-3"
                        >
                            <GlideLink href="#work" variant="solid" label="Browse">
                                View missions
                                <ArrowUpRight className="h-4 w-4" />
                            </GlideLink>
                            <GlideLink href="#contact" variant="outline" label="Say hi">
                                Contact
                            </GlideLink>
                        </motion.div>
                    </div>

                    <motion.dl
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.2, delay: 1.3 }}
                        className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-fg/20 pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0"
                    >
                        <Cell label="Focus" wide>
                            <RoleRotator roles={profile.roles} />
                        </Cell>
                        <Cell label="Base">{profile.shortLocation}</Cell>
                        <Cell label="Mission elapsed">
                            <MissionClock className="tabular-nums" />
                        </Cell>
                    </motion.dl>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.6 }}
                    className="mt-12 hidden items-center gap-4 [@media(min-height:700px)]:flex"
                >
                    <Link
                        href="#about"
                        aria-label="Scroll to about"
                        className="group flex items-center gap-4"
                    >
                        <span className="relative h-12 w-px overflow-hidden bg-fg/15">
                            <span className="animate-cue absolute inset-0 bg-fg" />
                        </span>
                        <span className="eyebrow transition-colors group-hover:text-fg">Scroll</span>
                    </Link>
                </motion.div>
            </motion.div>
        </section>
    )
}

/* ------------------------------------------------------------------ */

/** One line of the name. Each letter rises out of the line's clip box on a
 *  stagger while the tracking tightens from wide to set, so the word seems
 *  to assemble and then lock. */
function NameLine({ text, delay }: { text: string; delay: number }) {
    return (
        <span className="line-clip" aria-hidden="true">
            <motion.span
                className="wordmark flex"
                initial={{ letterSpacing: "0.16em" }}
                animate={{ letterSpacing: "0.004em" }}
                transition={{ duration: 2.4, delay, ease: GLIDE }}
            >
                {text.split("").map((ch, i) => (
                    <motion.span
                        key={i}
                        className="inline-block"
                        initial={{ y: "112%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 1.2, delay: delay + i * 0.05, ease: GLIDE }}
                    >
                        {ch}
                    </motion.span>
                ))}
            </motion.span>
        </span>
    )
}

function Cell({
    label,
    wide,
    children,
}: {
    label: string
    wide?: boolean
    children: React.ReactNode
}) {
    return (
        <div className={`flex flex-col gap-2.5 ${wide ? "col-span-2" : ""}`}>
            <dt className="eyebrow">{label}</dt>
            <dd className="font-display text-xl font-semibold uppercase leading-none tracking-[0.1em] md:text-2xl">
                {children}
            </dd>
        </div>
    )
}

function RoleRotator({ roles }: { roles: string[] }) {
    const [i, setI] = useState(0)

    useEffect(() => {
        const id = window.setInterval(() => setI((v) => (v + 1) % roles.length), 2600)
        return () => window.clearInterval(id)
    }, [roles.length])

    return (
        // Fixed height so the grid never reflows as words swap
        <span className="relative block h-7 overflow-hidden">
            {roles.map((role, index) => (
                <motion.span
                    key={role}
                    className="absolute inset-0 flex items-center whitespace-nowrap"
                    initial={false}
                    animate={
                        index === i
                            ? { y: "0%", opacity: 1 }
                            : { y: index < i ? "-120%" : "120%", opacity: 0 }
                    }
                    transition={{ duration: 0.75, ease: GLIDE }}
                >
                    {role}
                </motion.span>
            ))}
        </span>
    )
}
