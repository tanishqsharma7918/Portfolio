"use client"

import Image from "next/image"
import { certifications, education, intro, profile } from "@/lib/content"
import { BmwHeading } from "@/components/bmw/heading"
import { Reveal, WordReveal } from "@/components/ui/reveal"

export function BmwAbout() {
    return (
        <section id="about" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-20 md:px-10 md:py-24">
            <BmwHeading eyebrow="About" lines={["Analytics with", "an engineer's hands"]} />

            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-6 lg:col-span-7">
                    <WordReveal
                        text={intro.lines[0]}
                        className="font-display text-[clamp(1.75rem,3vw,2.5rem)] uppercase leading-[1.15] tracking-[1.5px] text-white"
                    />
                    {intro.lines.slice(1).map((line, i) => (
                        <WordReveal key={i} text={line} delay={0.1 + i * 0.05} className="m-body" />
                    ))}
                </div>

                <Reveal className="lg:col-span-5">
                    <figure className="bg-[#1a1a1a]">
                        <div className="relative aspect-[4/5] overflow-hidden">
                            <Image
                                src="/profile-garden.jpg"
                                alt={`${profile.name}, arms crossed in a garden`}
                                fill
                                sizes="(min-width: 1024px) 36vw, 90vw"
                                className="object-cover"
                                style={{ objectPosition: "50% 22%", filter: "grayscale(1) contrast(1.1) brightness(0.92)" }}
                            />
                            <span className="m-stripe absolute inset-x-0 bottom-0" />
                        </div>
                        <figcaption className="m-label flex justify-between p-5 text-[#bbb]">
                            <span>{profile.name}</span>
                            <span className="text-[#7e7e7e]">{profile.shortLocation}</span>
                        </figcaption>
                    </figure>
                </Reveal>
            </div>

            <div className="mt-16 grid gap-px bg-[#3c3c3c] md:grid-cols-2">
                <div className="bg-black p-6 md:p-10">
                    <p className="m-label text-[#7e7e7e]">Education</p>
                    <div className="mt-6 flex flex-col">
                        {education.map((item) => (
                            <div key={item.degree} className="border-t border-[#3c3c3c] py-6 first:border-t-0 first:pt-0">
                                <h3 className="m-title">{item.degree}</h3>
                                <p className="mt-2 text-lg text-white">
                                    {item.school} <span className="text-[#7e7e7e]">· {item.grade}</span>
                                </p>
                                <p className="m-label mt-2 text-[#7e7e7e]">{item.period}</p>
                                <p className="mt-3 max-w-md text-base leading-snug text-[#bbb]">{item.modules}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="bg-black p-6 md:p-10">
                    <p className="m-label text-[#7e7e7e]">Certifications</p>
                    <div className="mt-6 flex flex-col">
                        {certifications.map((cert) => (
                            <div
                                key={cert.name}
                                className="flex items-baseline justify-between gap-6 border-t border-[#3c3c3c] py-4 first:border-t-0 first:pt-0"
                            >
                                <span className="text-lg leading-snug text-white">{cert.name}</span>
                                <span className="m-label shrink-0 text-right text-[#7e7e7e]">
                                    {cert.issuer} · {cert.date}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
