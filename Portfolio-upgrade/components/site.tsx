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
import { BmwNav } from "@/components/bmw/nav"
import { BmwHero } from "@/components/bmw/hero"
import { MarqueeStrip } from "@/components/bmw/marquee-strip"
import { BmwStats } from "@/components/bmw/stats"
import { BmwAbout } from "@/components/bmw/about"
import { BmwProjects } from "@/components/bmw/projects"
import { BmwExperience } from "@/components/bmw/experience"
import { BmwSkills } from "@/components/bmw/skills"
import { BmwPraise } from "@/components/bmw/praise"
import { BmwContact } from "@/components/bmw/contact"
import { BmwFooter } from "@/components/bmw/footer"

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
            <BmwNav />
            <main className="relative">
                <BmwHero />
                <MarqueeStrip />
                <BmwStats />
                <BmwAbout />
                <BmwProjects />
                <BmwExperience />
                <BmwSkills />
                <BmwPraise />
                <BmwContact />
            </main>
            <BmwFooter />
        </>
    )
}
