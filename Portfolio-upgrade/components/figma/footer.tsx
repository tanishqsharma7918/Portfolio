"use client"

import Link from "next/link"
import { navLinks, profile, projects } from "@/lib/content"

export function FigmaFooter() {
    const head = "f-eyebrow mb-4 block"
    const link = "block py-1 text-base font-[400] hover:underline underline-offset-4"

    return (
        <footer className="mt-8 bg-black text-white">
            <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-16 md:grid-cols-4 md:px-8 md:py-20">
                <div>
                    <span className={head}>Portfolio</span>
                    {navLinks.map((l) => (
                        <Link key={l.name} href={l.href} className={link}>
                            {l.name}
                        </Link>
                    ))}
                </div>
                <div>
                    <span className={head}>Projects</span>
                    {projects.map((p) => (
                        <Link key={p.id} href="#work" className={link}>
                            {p.title}
                        </Link>
                    ))}
                </div>
                <div>
                    <span className={head}>Connect</span>
                    <a href={`mailto:${profile.email}`} className={link}>
                        Email
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" className={link}>
                        LinkedIn
                    </a>
                    <a href={profile.github} target="_blank" rel="noreferrer noopener" className={link}>
                        GitHub
                    </a>
                </div>
                <div>
                    <span className={head}>Base</span>
                    <p className="text-base font-[400]">{profile.location}</p>
                    <Link href="#home" className={`${link} mt-4`}>
                        Back to top ↑
                    </Link>
                </div>
            </div>

            <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 border-t border-white/15 px-4 py-8 md:flex-row md:items-center md:px-8">
                <p className="text-[clamp(2rem,6vw,4.5rem)] font-[340] leading-none tracking-[-0.03em]">
                    {profile.name}
                </p>
                <p className="f-eyebrow !text-white/70">
                    © {new Date().getFullYear()} {profile.name}
                </p>
            </div>
        </footer>
    )
}
