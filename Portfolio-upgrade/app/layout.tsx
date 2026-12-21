import type { Metadata, Viewport } from "next"
import { EB_Garamond, Inter, JetBrains_Mono, Saira } from "next/font/google"
import "./globals.css"

import { MotionProvider } from "@/components/motion-provider"
import { SmoothScroll } from "@/components/smooth-scroll"
import { Preloader } from "@/components/preloader"
import { Hud } from "@/components/hud"
import { profile } from "@/lib/content"

// Three families with three jobs, and they do not trade places:
//   display — headlines and the wordmark, capitals, wide tracking
//   text    — running copy, a serif
//   mono    — buttons, navigation, captions
// Open substitutes for the marque's own faces; the split matters more than
// the exact letterforms.
const display = Saira({
    subsets: ["latin"],
    weight: ["300", "400"],
    variable: "--font-display",
    display: "swap",
})

const text = EB_Garamond({
    subsets: ["latin"],
    weight: ["400"],
    style: ["normal", "italic"],
    variable: "--font-text",
    display: "swap",
})

// The second look's face. On Apple hardware the system font takes over first.
const ui = Inter({
    subsets: ["latin"],
    variable: "--font-ui",
    display: "swap",
})

const mono = JetBrains_Mono({
    subsets: ["latin"],
    weight: ["400"],
    variable: "--font-mono",
    display: "swap",
})

export const metadata: Metadata = {
    metadataBase: new URL("https://tanishqsharma.vercel.app"),
    title: {
        default: `${profile.name} — ${profile.role}`,
        template: `%s — ${profile.name}`,
    },
    description: profile.metaDescription,
    keywords: [
        "Tanishq Sharma",
        "Business Analytics",
        "Data Scientist",
        "Machine Learning Engineer",
        "LLM",
        "RAG",
        "Power BI",
        "Portfolio",
    ],
    authors: [{ name: profile.name, url: profile.linkedin }],
    creator: profile.name,
    openGraph: {
        type: "website",
        title: `${profile.name} — ${profile.role}`,
        description: profile.metaDescription,
        siteName: `${profile.name} Portfolio`,
        images: [{ url: profile.photo, width: 1200, height: 630, alt: profile.name }],
    },
    twitter: {
        card: "summary_large_image",
        title: `${profile.name} — ${profile.role}`,
        description: profile.metaDescription,
    },
    robots: { index: true, follow: true },
}

export const viewport: Viewport = {
    themeColor: "#000000",
    width: "device-width",
    initialScale: 1,
}

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className="dark" suppressHydrationWarning>
            <head>
                {/* Applied before first paint, so a stored look never flashes
                    the other one on the way in. */}
                <script
                    dangerouslySetInnerHTML={{
                        __html: `try{if(localStorage.getItem("skin")==="apple")document.documentElement.dataset.theme="apple"}catch(e){}`,
                    }}
                />
            </head>
            <body
                className={`${text.variable} ${display.variable} ${mono.variable} ${ui.variable} font-sans antialiased`}
            >
                <a
                    href="#work"
                    className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:border focus:border-fg focus:bg-bg focus:px-5 focus:py-3 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:text-fg"
                >
                    Skip to content
                </a>

                <MotionProvider>
                    <Preloader />
                    <SmoothScroll />
                    <Hud />

                    {children}
                </MotionProvider>
            </body>
        </html>
    )
}
