import { useSyncExternalStore } from "react"

/**
 * The page has two looks. The choice lives on <html data-theme>, so CSS can
 * restyle everything from one attribute, and in localStorage so it survives a
 * reload. Components that need a different *structure* (not just different
 * paint) read it with useSkin().
 */
export type Skin = "figma" | "apple"

export const SKIN_KEY = "skin"

const listeners = new Set<() => void>()

function read(): Skin {
    return document.documentElement.dataset.theme === "apple" ? "apple" : "figma"
}

function subscribe(cb: () => void) {
    listeners.add(cb)
    return () => {
        listeners.delete(cb)
    }
}

/** The server always renders the default look; the client corrects after
 *  hydration if a different one was stored. */
export function useSkin(): Skin {
    return useSyncExternalStore(subscribe, read, () => "figma")
}

export function applySkin(next: Skin) {
    document.documentElement.dataset.theme = next
    try {
        localStorage.setItem(SKIN_KEY, next)
    } catch {
        // Private mode: the choice just won't persist.
    }
    listeners.forEach((l) => l())
}
