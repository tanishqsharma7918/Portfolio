"use client"

import Image from "next/image"
import { certifications, education, intro, profile } from "@/lib/content"
import { FigmaHeading } from "@/components/figma/heading"
import { Reveal, WordReveal } from "@/components/ui/reveal"

export function FigmaAbout() {
    return (
        <section id="about" className="mx-auto max-w-[1280px] scroll-mt-20 px-4 py-16 md:px-8 md:py-24">
            <FigmaHeading eyebrow="About" lines={["Analytics with", "an engineer's hands"]} />

            <div className="grid gap-4 lg:grid-cols-12">
                <Reveal className="lg:col-span-5">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-pink p-6">
                        <div className="relative h-full w-full overflow-hidden rounded-[8px]">
                            <Image
                                src={profile.photo}
                                alt={`${profile.name}, portrait`}
                                fill
                                sizes="(min-width: 1024px) 38vw, 90vw"
                                className="object-cover"
                                style={{ objectPosition: "50% 12%" }}
                            />
                        </div>
                    </div>
                </Reveal>

                <div className="flex flex-col gap-4 lg:col-span-7">
                    <div className="rounded-[24px] bg-cream p-7 md:p-10">
                        <WordReveal text={intro.lines[0]} className="f-sub" />
                        <div className="mt-6 flex flex-col gap-4">
                            {intro.lines.slice(1).map((line, i) => (
                                <WordReveal key={i} text={line} delay={0.1 + i * 0.05} className="text-lg font-[330] leading-snug" />
                            ))}
                        </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <Reveal>
                            <div className="h-full rounded-[24px] bg-[#f7f7f5] p-7">
                                <p className="f-eyebrow">Education</p>
                                <div className="mt-5 flex flex-col gap-6">
                                    {education.map((item) => (
                                        <div key={item.degree}>
                                            <h3 className="text-xl font-[700] leading-snug">{item.degree}</h3>
                                            <p className="mt-1 text-base font-[400]">
                                                {item.school} · {item.grade}
                                            </p>
                                            <p className="f-eyebrow mt-2 !normal-case !tracking-normal opacity-70">{item.period}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                        <Reveal delay={0.08}>
                            <div className="h-full rounded-[24px] bg-mint p-7">
                                <p className="f-eyebrow">Certifications</p>
                                <div className="mt-5 flex flex-col">
                                    {certifications.map((cert) => (
                                        <div key={cert.name} className="border-t border-black/15 py-3 first:border-t-0 first:pt-0">
                                            <p className="text-base font-[480] leading-snug">{cert.name}</p>
                                            <p className="f-eyebrow mt-1 !normal-case !tracking-normal opacity-70">
                                                {cert.issuer} · {cert.date}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    )
}
