"use client"

import { useEffect, useState } from "react"

const pad = (n: number) => String(n).padStart(2, "0")

/** Time since the page opened, as a launch clock. Ticks on the client only,
 *  so the server and first client render agree on T+ 00:00:00. */
export function MissionClock({ className }: { className?: string }) {
    const [s, setS] = useState(0)

    useEffect(() => {
        const t0 = Date.now()
        const id = window.setInterval(
            () => setS(Math.floor((Date.now() - t0) / 1000)),
            1000
        )
        return () => window.clearInterval(id)
    }, [])

    return (
        <span className={className} suppressHydrationWarning>
            T+ {pad(Math.floor(s / 3600))}:{pad(Math.floor(s / 60) % 60)}:{pad(s % 60)}
        </span>
    )
}
