import type { Metadata, Viewport } from "next"
import { Barlow_Condensed, Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"

import { MotionProvider } from "@/components/motion-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { SmoothScroll } from "@/components/smooth-scroll"
import { Cursor } from "@/components/cursor"
import { Grain } from "@/components/grain"
import { Preloader } from "@/components/preloader"
import { Galaxy } from "@/components/galaxy"
import { Hud } from "@/components/hud"
import { profile } from "@/lib/content"

const sans = Inter({
    subsets: ["latin"],
    variable: "--font-sans",
    display: "swap",
})

// Display face. A condensed grotesque set in capitals is the closest freely
// licensed relative of the D-DIN cut the mission-control look is built on.
const display = Barlow_Condensed({
    subsets: ["latin"],
    weight: ["500", "600", "700"],
    variable: "--font-display",
    display: "swap",
})

const mono = JetBrains_Mono({
    subsets: ["latin"],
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
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#ffffff" },
        { media: "(prefers-color-scheme: dark)", color: "#000000" },
    ],
    width: "device-width",
    initialScale: 1,
}

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                {/* Applied before first paint, so a stored accent never flashes
                    violet on the way in. */}
                <script
                    dangerouslySetInnerHTML={{
                        __html: `try{var a=localStorage.getItem("accent-theme");if(a)document.documentElement.dataset.accent=a}catch(e){}`,
                    }}
                />
            </head>
            <body
                className={`${sans.variable} ${display.variable} ${mono.variable} font-sans antialiased`}
            >
                <ThemeProvider
                    attribute="class"
                    defaultTheme="dark"
                    enableSystem
                    disableTransitionOnChange
                >
                    <a
                        href="#work"
                        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-fg focus:px-5 focus:py-3 focus:text-sm focus:text-bg"
                    >
                        Skip to content
                    </a>

                    <MotionProvider>
                        <Preloader />
                        <SmoothScroll />
                        <Galaxy />
                        <Grain />
                        <Cursor />
                        <Hud />

                        {children}
                    </MotionProvider>
                </ThemeProvider>
            </body>
        </html>
    )
}
