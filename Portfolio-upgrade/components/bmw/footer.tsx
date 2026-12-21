"use client"

import Link from "next/link"
import { navLinks, profile, projects } from "@/lib/content"

export function BmwFooter() {
    const head = "m-label mb-5 block text-white"
    const link = "block py-1 text-base text-[#7e7e7e] transition-colors hover:text-white"

    return (
        <footer className="bg-black">
            <span className="m-stripe" />
            <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 md:grid-cols-4 md:px-10 md:py-20">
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
                    <p className="text-base text-[#7e7e7e]">{profile.location}</p>
                    <Link href="#home" className={`${link} mt-4`}>
                        Back to top ↑
                    </Link>
                </div>
            </div>

            <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 border-t border-[#3c3c3c] px-5 py-8 md:flex-row md:items-end md:px-10">
                <p className="font-display text-[clamp(2.25rem,7vw,5.5rem)] uppercase leading-none tracking-[2px] text-white/90">
                    {profile.name}
                </p>
                <p className="m-label text-[#7e7e7e]">
                    © {new Date().getFullYear()} {profile.name}
                </p>
            </div>
        </footer>
    )
}
