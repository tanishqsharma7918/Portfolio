"use client"

import Link from "next/link"
import { navLinks, profile, projects } from "@/lib/content"

/**
 * Four columns of links, a copyright line, and the wordmark set at the
 * bottom with the widest tracking in the system.
 */
export function Footer() {
    const col = "flex flex-col gap-3"
    const link =
        "link-underline w-fit font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-fg"

    return (
        <footer className="border-t border-fg/15">
            <div className="shell grid gap-12 py-16 md:grid-cols-4 md:py-20">
                <div className={col}>
                    <span className="eyebrow !text-fg">Portfolio</span>
                    {navLinks.map((l) => (
                        <Link key={l.name} href={l.href} className={link}>
                            {l.name}
                        </Link>
                    ))}
                </div>

                <div className={col}>
                    <span className="eyebrow !text-fg">Missions</span>
                    {projects.map((p) => (
                        <Link key={p.id} href="#work" className={link}>
                            {p.title}
                        </Link>
                    ))}
                </div>

                <div className={col}>
                    <span className="eyebrow !text-fg">Connect</span>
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

                <div className={col}>
                    <span className="eyebrow !text-fg">Base</span>
                    <span className="font-mono text-xs uppercase leading-relaxed tracking-[0.18em] text-muted">
                        {profile.location}
                    </span>
                    <Link href="#home" className={`${link} mt-4`}>
                        Back to top ↑
                    </Link>
                </div>
            </div>

            <div className="shell flex flex-col items-center gap-6 border-t border-fg/15 py-12">
                <p className="text-sm text-muted/80">
                    © {new Date().getFullYear()} {profile.name}. All rights reserved.
                </p>
                <span className="font-display text-sm uppercase tracking-[0.43em] text-fg">
                    {profile.name}
                </span>
            </div>
        </footer>
    )
}
