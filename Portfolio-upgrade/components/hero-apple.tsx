"use client"

import {
    AnimatePresence,
    motion,
    useMotionValueEvent,
    useScroll,
    useTransform,
} from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { useEffect, useMemo, useRef, useState } from "react"
import { profile } from "@/lib/content"
import { GlideLink } from "@/components/ui/glide-button"

const GLIDE = [0.16, 1, 0.3, 1] as const

/**
 * The gallery: six portrait photographs, each shown whole in a portrait frame
 * instead of being cropped to a landscape screen. The outdoor frames lead —
 * warm light and open sky sit better on a white page than a studio backdrop.
 * `position` picks the part of each photo that stays in frame; `zoom` pushes
 * one frame in a little so its edge falls outside the card.
 */
const SLIDES: {
    src: string
    alt: string
    position: string
    zoom?: number
    origin?: string
    title: string
    sub: string
}[] = [
    {
        src: "/profile-rooftop.webp",
        alt: `${profile.name}, outdoors`,
        position: "50% 46%",
        title: "Built to answer.",
        sub: "Semantic caching. Smaller prompts. One second.",
    },
    {
        src: "/profile-garden.jpg",
        alt: `${profile.name}, arms crossed in a garden`,
        position: "50% 30%",
        title: `Hi, I\u2019m ${profile.firstName}.`,
        sub: `${profile.role} \u00b7 ${profile.shortLocation}`,
    },
    {
        src: "/profile-dark.jpg",
        alt: `${profile.name}, studio portrait`,
        position: "50% 10%",
        title: "Open to new roles.",
        sub: "Data science, ML engineering and analytics.",
    },
    {
        src: "/profile-terrace.webp",
        alt: `${profile.name}, on a terrace`,
        position: "35% 30%",
        zoom: 1.15,
        origin: "25% 25%",
        title: "Systems that earn their keep.",
        sub: "Agentic pipelines, text-to-SQL and retrieval.",
    },
    {
        src: "/profile-standing.jpg",
        alt: `${profile.name}, standing`,
        position: "50% 10%",
        title: "Let\u2019s build something worth measuring.",
        sub: profile.email,
    },
    {
        src: profile.photo,
        alt: `${profile.name}, portrait`,
        position: "50% 10%",
        title: "Analytics with an engineer\u2019s hands.",
        sub: "MSc Business Analytics \u00b7 University of Birmingham",
    },
]

function useViewport() {
    const [size, setSize] = useState({ w: 1280, h: 800 })
    useEffect(() => {
        const set = () => setSize({ w: window.innerWidth, h: window.innerHeight })
        set()
        window.addEventListener("resize", set)
        return () => window.removeEventListener("resize", set)
    }, [])
    return size
}

const ease = (t: number) => 1 - Math.pow(1 - t, 3)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/**
 * One pinned scene, driven entirely by scroll. A headline sits over a small
 * portrait peeking up from the bottom; as you scroll, the headline lifts away
 * while the portrait rises, grows to its full size and settles beside a line
 * of copy over a soft wash of its own colours, with the gallery controls
 * underneath. The card only ever moves by transform, so nothing reflows.
 */
export function AppleHero() {
    const ref = useRef<HTMLElement | null>(null)
    const { scrollYProgress: p } = useScroll({
        target: ref,
        offset: ["start start", "end end"],
    })
    const { w, h } = useViewport()
    const compact = w < 900

    const [slide, setSlide] = useState(0)
    const [opened, setOpened] = useState(false)
    const go = (n: number) => setSlide((n + SLIDES.length) % SLIDES.length)

    // Only start turning once the scene has finished opening.
    useMotionValueEvent(p, "change", (v) => setOpened(v > 0.72))
    useEffect(() => {
        if (!opened) return
        const id = window.setInterval(() => setSlide((i) => (i + 1) % SLIDES.length), 6000)
        return () => window.clearInterval(id)
    }, [opened, slide])

    // Final and starting geometry of the card, in pixels.
    const g = useMemo(() => {
        const H = compact ? Math.min(h * 0.5, w * 0.95) : Math.min(h * 0.76, 760)
        const W = Math.min(H * 0.8, compact ? w * 0.78 : w * 0.4)
        const cx = compact ? w / 2 : w * 0.66
        const top = compact ? Math.max(76, h * 0.09) : (h - H) / 2 - 8
        const peekW = Math.min(w * 0.34, 380)
        return {
            W,
            H: W / 0.8,
            cx,
            top,
            s0: peekW / W,
            x0: w / 2 - cx,
            y0: h * 0.66 - top,
        }
    }, [w, h, compact])

    const textOpacity = useTransform(p, [0, 0.26], [1, 0])
    const textY = useTransform(p, [0, 0.3], [0, -90])
    const textScale = useTransform(p, [0, 0.3], [1, 0.94])

    const t = useTransform(p, [0, 0.72], [0, 1])
    const x = useTransform(t, (v) => lerp(g.x0, 0, ease(v)))
    const y = useTransform(t, (v) => lerp(g.y0, 0, ease(v)))
    const scale = useTransform(t, (v) => lerp(g.s0, 1, ease(v)))

    const washOpacity = useTransform(p, [0.4, 0.75], [0, 1])
    const copyOpacity = useTransform(p, [0.58, 0.82], [0, 1])
    const copyY = useTransform(p, [0.58, 0.82], [36, 0])
    const controlsOpacity = useTransform(p, [0.66, 0.84], [0, 1])

    return (
        <section id="home" ref={ref} className="relative h-[340svh] bg-bg">
            <div className="sticky top-0 h-[100svh] overflow-hidden">
                {/* Ambient wash: the current photo, blurred, behind everything */}
                <motion.div
                    aria-hidden="true"
                    style={{ opacity: washOpacity }}
                    className="absolute inset-0 bg-[#1d1d1f]"
                >
                    <AnimatePresence initial={false}>
                        <motion.div
                            key={slide}
                            className="absolute inset-0"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.3, ease: GLIDE }}
                        >
                            <Image
                                src={SLIDES[slide].src}
                                alt=""
                                fill
                                sizes="50vw"
                                className="scale-125 object-cover blur-3xl brightness-[0.6] saturate-150"
                            />
                        </motion.div>
                    </AnimatePresence>
                </motion.div>

                {/* Opening headline */}
                <motion.div
                    style={{ opacity: textOpacity, y: textY, scale: textScale }}
                    className="absolute inset-x-0 top-0 z-10 flex flex-col items-center px-6 pt-24 text-center md:pt-28"
                >
                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2, ease: GLIDE }}
                        className="text-xl font-semibold text-fg md:text-[1.3125rem]"
                    >
                        {profile.role}
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, delay: 0.3, ease: GLIDE }}
                        className="text-display mt-2 max-w-4xl text-balance !text-[clamp(2.5rem,6vw,5rem)]"
                    >
                        {profile.tagline}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.1, delay: 0.55, ease: GLIDE }}
                        className="mt-5 max-w-xl text-balance text-xl font-light leading-snug text-fg md:text-2xl"
                    >
                        Hi, I&apos;m {profile.firstName}. I build production LLM systems — agentic
                        pipelines, text-to-SQL and retrieval.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.1, delay: 0.7, ease: GLIDE }}
                        className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3"
                    >
                        <GlideLink href="#work" variant="solid" label="Browse" magnetic={false}>
                            View selected work
                        </GlideLink>
                        <a href="#contact" className="text-xl text-accent hover:underline">
                            Get in touch ›
                        </a>
                    </motion.div>
                </motion.div>

                {/* Copy beside (or below) the card, once it has settled */}
                <motion.div
                    style={{ opacity: copyOpacity, y: copyY }}
                    className={`pointer-events-none absolute inset-x-0 z-10 ${
                        compact ? "bottom-0 px-6 pb-[17svh] text-center" : "top-0 h-full"
                    }`}
                >
                    <div
                        className={
                            compact
                                ? "mx-auto max-w-md"
                                : "shell flex h-full items-center"
                        }
                    >
                        <div className={compact ? "" : "max-w-[38%]"}>
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={slide}
                                    initial={{ opacity: 0, y: 18 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.7, ease: GLIDE }}
                                >
                                    <h2
                                        className="text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[1.05] text-white"
                                        style={{ letterSpacing: "-0.02em" }}
                                    >
                                        {SLIDES[slide].title}
                                    </h2>
                                    <p className="mt-4 text-xl font-light leading-snug text-white/85 md:text-2xl">
                                        {SLIDES[slide].sub}
                                    </p>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </motion.div>

                {/* The portrait card */}
                <motion.div
                    style={{
                        x,
                        y,
                        scale,
                        width: g.W,
                        height: g.H,
                        left: g.cx - g.W / 2,
                        top: g.top,
                        transformOrigin: "50% 0%",
                    }}
                    className="absolute z-20 overflow-hidden rounded-[22px] bg-[#1d1d1f] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)]"
                >
                    <motion.div
                        className="absolute inset-0"
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.2}
                        onDragEnd={(_, info) => {
                            if (info.offset.x < -50) go(slide + 1)
                            else if (info.offset.x > 50) go(slide - 1)
                        }}
                    >
                        <AnimatePresence initial={false}>
                            <motion.div
                                key={slide}
                                className="absolute inset-0"
                                initial={{ opacity: 0, scale: 1.08 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 1.2, ease: GLIDE }}
                            >
                                <Image
                                    src={SLIDES[slide].src}
                                    alt={SLIDES[slide].alt}
                                    fill
                                    priority
                                    sizes="(min-width: 900px) 40vw, 80vw"
                                    draggable={false}
                                    className="select-none object-cover"
                                    style={{
                                        objectPosition: SLIDES[slide].position,
                                        transform: SLIDES[slide].zoom
                                            ? `scale(${SLIDES[slide].zoom})`
                                            : undefined,
                                        transformOrigin: SLIDES[slide].origin,
                                    }}
                                />
                            </motion.div>
                        </AnimatePresence>
                    </motion.div>
                </motion.div>

                {/* Gallery controls, under the card */}
                <motion.div
                    style={{
                        opacity: controlsOpacity,
                        left: g.cx,
                        top: g.top + g.H + 18,
                    }}
                    className={`absolute z-30 flex -translate-x-1/2 items-center gap-3 ${
                        opened ? "" : "pointer-events-none"
                    }`}
                >
                    <button
                        onClick={() => go(slide - 1)}
                        aria-label="Previous photo"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors hover:bg-white/35"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </button>
                    <div className="flex items-center gap-2.5 rounded-full bg-white/20 px-4 py-3.5 backdrop-blur-md">
                        {SLIDES.map((sl, i) => (
                            <button
                                key={sl.src}
                                onClick={() => go(i)}
                                aria-label={`Show photo ${i + 1}`}
                                aria-current={i === slide}
                                className="relative h-2 overflow-hidden rounded-full bg-white/40 transition-[width] duration-500 ease-glide"
                                style={{ width: i === slide ? 34 : 8 }}
                            >
                                {i === slide && opened ? (
                                    <motion.span
                                        key={slide}
                                        className="absolute inset-y-0 left-0 w-full origin-left bg-white"
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: 1 }}
                                        transition={{ duration: 6, ease: "linear" }}
                                    />
                                ) : i === slide ? (
                                    <span className="absolute inset-0 bg-white" />
                                ) : null}
                            </button>
                        ))}
                    </div>
                    <button
                        onClick={() => go(slide + 1)}
                        aria-label="Next photo"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors hover:bg-white/35"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </button>
                </motion.div>
            </div>
        </section>
    )
}
