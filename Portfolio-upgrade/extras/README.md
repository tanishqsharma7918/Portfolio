# Extras — parked, not deleted

These pieces were part of earlier versions of the site and are switched off in
the current Bugatti-style build. They are excluded from the TypeScript project
(see `tsconfig.json`), so they cost nothing at build time and nothing ships.

| File | What it was |
| --- | --- |
| `components/galaxy.tsx` | The full-page starfield, nebulae and black hole (canvas, ~1.7k lines). |
| `components/grain.tsx` | Film-grain overlay. |
| `components/cursor.tsx` | Custom cursor with labels. |
| `components/social-sidebar.tsx` | Left-edge social rail. |
| `components/marquee.tsx` | Scrolling tools strip. |
| `components/theme-switcher.tsx`, `theme-provider.tsx`, `lib/themes.ts` | The four-tone theme ring. |
| `components/ui/brand-mark.tsx`, `monogram.tsx` | The orbiting-electron "T" mark. |
| `components/ui/portrait.tsx` | Tilting portrait card. |
| `design/SPACEX-DESIGN.md` | The SpaceX design spec the previous version was built from. |

The complete SpaceX version also lives on the git branch `spacex-redesign`.

The Bugatti look was replaced by the Figma look. It is saved whole in the local
commit `751e40a` (branch `bugatti-redesign`); `git show 751e40a --stat` lists
its files, and `extras/design/BUGATTI-DESIGN.md` is its spec. The Apple look
still sits on top of that commit's base styles in `app/globals.css`.

## Putting the galaxy back

1. Move `extras/components/galaxy.tsx` (and, if wanted, `grain.tsx`, `cursor.tsx`)
   back to `components/`.
2. In `app/layout.tsx`, import and render `<Galaxy />` (and `<Grain />`, `<Cursor />`)
   inside `<body>`, before `{children}`.
3. The galaxy reads these CSS variables from `app/globals.css`: `--star`,
   `--nebula-a`, `--nebula-b`, `--nebula-strength`, `--vignette-mid`,
   `--vignette-edge`. Add them back under `:root` (white stars, blue nebulae
   work well on the black ground).
4. Make sections transparent so the canvas shows through (they already are).

For the theme ring, restore `theme-provider.tsx`, `theme-switcher.tsx` and
`lib/themes.ts`, wrap the app in `<ThemeProvider>`, and add the per-tone
variable blocks back to `globals.css`.

## Looks that were replaced

| Look | Where it is saved |
| --- | --- |
| Figma (pastel colour blocks) | Local commit `cdc2871`; spec in `extras/design/FIGMA-DESIGN.md` |
| Bugatti | Local commit `751e40a`; spec in `extras/design/BUGATTI-DESIGN.md` |
| SpaceX | Branch `spacex-redesign`; spec in `extras/design/SPACEX-DESIGN.md` |

The current default is the Apple look (spec in `DESIGN.md`), with the BMW M look
(`components/bmw/*`, spec in `extras/design/BMW-DESIGN.md`) one tap away on the
round button.
