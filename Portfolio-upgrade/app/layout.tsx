import type { Metadata, Viewport } from "next"
import { Inter, Rajdhani } from "next/font/google"
import localFont from "next/font/local"
import "./globals.css"

import { MotionProvider } from "@/components/motion-provider"
import { SmoothScroll } from "@/components/smooth-scroll"
import { Preloader } from "@/components/preloader"
import { Hud } from "@/components/hud"
import { profile } from "@/lib/content"

// Fantomen for headlines (capitals only, so it is only ever used for the
// stamped display voice), Rajdhani for everything you read, in the BMW look.
// Inter backs the Apple look, which is the default.
const display = localFont({
    src: "./fonts/Fantomen.ttf",
    variable: "--font-display",
    display: "swap",
})

const body = Rajdhani({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-body",
    display: "swap",
})

const ui = Inter({
    subsets: ["latin"],
    variable: "--font-ui",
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
        <html lang="en" data-theme="apple" suppressHydrationWarning>
            <head>
                {/* Applied before first paint, so a stored look never flashes
                    the other one on the way in. */}
                <script
                    dangerouslySetInnerHTML={{
                        __html: `try{if(localStorage.getItem("skin")==="bmw")document.documentElement.dataset.theme="bmw"}catch(e){}`,
                    }}
                />
            </head>
            <body
                className={`${display.variable} ${body.variable} ${ui.variable} font-sans antialiased`}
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
