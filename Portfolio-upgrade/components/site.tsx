"use client"

import { useSkin } from "@/lib/skin"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Stats } from "@/components/stats"
import { About } from "@/components/about"
import { Projects } from "@/components/projects"
import { Experience } from "@/components/experience"
import { Skills } from "@/components/skills"
import { Praise } from "@/components/praise"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { FigmaNav } from "@/components/figma/nav"
import { FigmaHero } from "@/components/figma/hero"
import { MarqueeStrip } from "@/components/figma/marquee-strip"
import { FigmaStats } from "@/components/figma/stats"
import { FigmaAbout } from "@/components/figma/about"
import { FigmaProjects } from "@/components/figma/projects"
import { FigmaExperience } from "@/components/figma/experience"
import { FigmaSkills } from "@/components/figma/skills"
import { FigmaPraise } from "@/components/figma/praise"
import { FigmaContact } from "@/components/figma/contact"
import { FigmaFooter } from "@/components/figma/footer"

/** The two looks share content and data, not markup: each is its own page. */
export function Site() {
    if (useSkin() === "apple") {
        return (
            <>
                <Navbar />
                <main className="relative">
                    <Hero />
                    <Stats />
                    <About />
                    <Projects />
                    <Experience />
                    <Skills />
                    <Praise />
                    <Contact />
                </main>
                <Footer />
            </>
        )
    }

    return (
        <>
            <FigmaNav />
            <main className="relative">
                <FigmaHero />
                <MarqueeStrip />
                <FigmaStats />
                <FigmaAbout />
                <FigmaProjects />
                <FigmaExperience />
                <FigmaSkills />
                <FigmaPraise />
                <FigmaContact />
            </main>
            <FigmaFooter />
        </>
    )
}
