import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"

import { MotionProvider } from "@/components/motion-provider"
import { SmoothScroll } from "@/components/smooth-scroll"
import { Preloader } from "@/components/preloader"
import { Hud } from "@/components/hud"
import { profile } from "@/lib/content"

// One variable sans, used at unusually fine weights (320, 340, 480, 540...),
// and one mono for the small uppercase labels. Open stand-ins for the
// marque's own faces.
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
    themeColor: "#ffffff",
    width: "device-width",
    initialScale: 1,
}

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" data-theme="figma" suppressHydrationWarning>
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
                className={`${ui.variable} ${mono.variable} font-sans antialiased`}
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
