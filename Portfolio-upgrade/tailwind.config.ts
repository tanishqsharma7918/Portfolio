import type { Config } from "tailwindcss"

const config = {
    darkMode: "class",
    content: [
        "./app/**/*.{ts,tsx}",
        "./components/**/*.{ts,tsx}",
    ],
    theme: {
        container: {
            center: true,
            padding: "1.5rem",
            screens: { "2xl": "1400px" },
        },
        extend: {
            colors: {
                bg: "rgb(var(--bg) / <alpha-value>)",
                surface: "rgb(var(--surface) / <alpha-value>)",
                fg: "rgb(var(--fg) / <alpha-value>)",
                muted: "rgb(var(--muted) / <alpha-value>)",
                line: "rgb(var(--line) / <alpha-value>)",
                accent: "rgb(var(--accent) / <alpha-value>)",
                gold: "rgb(var(--gold) / <alpha-value>)",
                body: "rgb(var(--body) / <alpha-value>)",
                lime: "rgb(var(--lime) / <alpha-value>)",
                lilac: "rgb(var(--lilac) / <alpha-value>)",
                cream: "rgb(var(--cream) / <alpha-value>)",
                pink: "rgb(var(--pink) / <alpha-value>)",
                mint: "rgb(var(--mint) / <alpha-value>)",
                coral: "rgb(var(--coral) / <alpha-value>)",
                navy: "rgb(var(--navy) / <alpha-value>)",
                magenta: "rgb(var(--magenta) / <alpha-value>)",
            },
            fontFamily: {
                sans: ["var(--font-ui)", "SF Pro Display", "system-ui", "Helvetica", "sans-serif"],
                display: ["var(--font-ui)", "SF Pro Display", "system-ui", "Helvetica", "sans-serif"],
                mono: ["var(--font-mono)", "SF Mono", "Menlo", "monospace"],
            },
            fontSize: {
                display: ["clamp(2.5rem, 7.2vw, 6.5rem)", { lineHeight: "1.06", letterSpacing: "0.06em" }],
                headline: ["clamp(2rem, 4.6vw, 3.75rem)", { lineHeight: "1.12", letterSpacing: "0.05em" }],
                title: ["clamp(1.15rem, 1.8vw, 1.5rem)", { lineHeight: "1.3", letterSpacing: "0.05em" }],
                eyebrow: ["0.6875rem", { lineHeight: "1.4", letterSpacing: "0.2em" }],
            },
            borderRadius: {
                xl: "24px",
                "2xl": "24px",
                "3xl": "32px",
                "4xl": "32px",
            },
            transitionTimingFunction: {
                glide: "cubic-bezier(0.16, 1, 0.3, 1)",
                swift: "cubic-bezier(0.22, 1, 0.36, 1)",
            },
            keyframes: {
                marquee: {
                    from: { transform: "translate3d(0,0,0)" },
                    to: { transform: "translate3d(-50%,0,0)" },
                },
                "fade-up": {
                    from: { opacity: "0", transform: "translateY(14px)" },
                    to: { opacity: "1", transform: "translateY(0)" },
                },
                shimmer: {
                    "0%": { backgroundPosition: "200% 0" },
                    "100%": { backgroundPosition: "-200% 0" },
                },
                "pulse-ring": {
                    "0%": { transform: "scale(0.9)", opacity: "0.7" },
                    "100%": { transform: "scale(1.6)", opacity: "0" },
                },
            },
            animation: {
                marquee: "marquee 42s linear infinite",
                "marquee-slow": "marquee 70s linear infinite",
                "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both",
                shimmer: "shimmer 6s linear infinite",
                "pulse-ring": "pulse-ring 2.2s cubic-bezier(0.16,1,0.3,1) infinite",
            },
        },
    },
    plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
