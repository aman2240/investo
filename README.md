# InvestoXpert — Homepage

A responsive single-page Next.js frontend for InvestoXpert, built from the Figma design.

## Setup

Requirements: **Node.js 20.9+** and npm.

```bash
npm install
npm run dev      # http://localhost:3000
```

Other commands:

```bash
npm run build    # production build (statically prerenders /)
npm run start    # serve the production build
npm run lint     # ESLint
```

## Tech stack

- **Next.js 16.5.3** — App Router, Turbopack
- **React 19.3.1**
- **Tailwind CSS 4.3.3** via `@tailwindcss/turbopack` (configured in `next.config.mjs`)
- **JavaScript only** (`.js` / `.jsx`, no TypeScript); `@/*` → `./src/*` alias in `jsconfig.json`
- **Poppins** via `next/font/google`, accent `#e51a4b`

## Implementation approach

**App Router, mostly Server Components.** `src/app/layout.js` provides the root layout (font, metadata) and `src/app/page.js` composes the homepage sections. Everything without `"use client"` renders on the server and is statically prerendered at build time (`npm run build` shows `○ /`). Only three components opt into client-side interactivity:

| Component | Client state |
| --- | --- |
| `src/components/home/Hero.jsx` | Background crossfade carousel (6 s, pauses when tab hidden, respects reduced motion) and Buy / Rent / AI tabs |
| `src/components/home/FeaturedProjects.jsx` | Filter pills |
| `src/components/home/FaqConversation.jsx` | FAQ accordion |

**Data-driven content.** All copy and image paths live in `src/data/home.js` and `src/data/images.js`; sections map over those arrays, so text and assets can be changed without editing component markup.

**Responsive layout.**
- Mobile-first Tailwind utilities plus a fluid `--gutter` (`16–40px` on phones/tablets, up to `160px` on wide desktops) shared by `Container`, `Header`, and `Hero`.
- The hero is locked to one viewport (`100svh`/`100dvh`), with its header, typography, spacing, tabs, and search widget sized by `clamp()` against **both** viewport width and small-viewport height. This keeps the entire hero visible on phones, landscape phones, tablets, laptops, and ultrawide screens without scrolling or clipping.
- Sections below use flexible grids, `minmax(0, …)` tracks, `min-w-0`, and contained horizontal carousels to avoid horizontal overflow at any width. `overflow-x: clip` on `html, body` is a safety net.
- One award thumbnail is flagged `rotate: 90` in `src/data/home.js` and rotated with `object-contain` via CSS in `src/app/globals.css`.

**Images and accessibility.** `next/image` is used throughout with `sizes` on every image and `priority` only on the first hero slide. The page uses proper landmarks, one `<h1>`, labelled controls, visible focus rings, and a `prefers-reduced-motion` fallback that disables the hero rotation and transitions.

## From Figma to code

1. **Audited the frames** in `design/hero/*.webp` for exact copy, section order, and tokens (Poppins, `#e51a4b`, container width, type scale); measured at 1440 and derived mobile/tablet rules where frames were missing.
2. **Exported clean assets** (no text baked into photos) into `public/images/`, named after their Figma image hashes in `src/data/images.js`.
3. **Mapped tokens** into `@theme inline` in `src/app/globals.css` and `next/font/google` in `src/app/layout.js`.
4. **Split the design into data-driven components**: shared `Header`/`Footer`/`Container`/`Icon`, 14 section components in `src/components/home/`, and copy in `src/data/home.js`.
5. **Rebuilt the hero** with the six clean photos crossfading under a left-to-right black shadow, with the header and search widget staying fixed above the slides.
6. **Adapted for all screens** with fluid gutters, a viewport-locked hero sized by width and height clamps, and flexible grids/carousels; added `"use client"` only for the three interactive widgets.

## Project structure

```
src/
  app/
    layout.js, globals.css, page.js   Root layout, tokens/styles, homepage
  components/
    Header.jsx, Footer.jsx            Shared header (overlay/solid) and footer
    home/                             Hero and 13 homepage sections
    ui/                               Container, Icon (inline SVG set)
  data/
    home.js, images.js                Copy and image path maps
public/images/                        Logos and homepage photos
```

## Notes and limits

- Static frontend with no backend; form/CTA links are placeholders (`#`) and filter tabs are UI-only.
- Figma reference folders (`design/`, `.figma-cache/`) and local working notes (`prompts/`, `plan.md`, `AGENTS.md`) are kept out of the deployment build; `.figma-cache/`, `prompts/`, `plan.md`, and `AGENTS.md` are gitignored.
