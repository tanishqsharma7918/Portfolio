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

export default function Home() {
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
