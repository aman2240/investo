# InvestoXpert — Frontend Assignment

A responsive Next.js frontend built from the InvestoXpert Figma file. It has one page: the homepage.

## Live pages (local)

| Route | Page | Figma frame |
| --- | --- | --- |
| `/` | Homepage | Home (`1:12437`) |

## Tech stack

- **Next.js 16.5.3** (App Router, Turbopack)
- **React 19.3.1**
- **Tailwind CSS 4.3.3** (design tokens in `src/app/globals.css`)
- **JavaScript only** (`.js` / `.jsx`), no TypeScript files
- Font: **Poppins** via `next/font/google` (300, 400, 500, 600, 700)
- Accent colour: `#e51a4b`

## Run locally

```bash
npm install
npm run dev      # http://127.0.0.1:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

## Folder structure

```
src/
  app/
    layout.js                 Root layout, Poppins, metadata
    globals.css               Tailwind import + colour tokens
    page.js                   Homepage (composes home sections)
  components/
    Header.jsx, Footer.jsx    Shared header (3 variants) and footer
    home/                     Homepage sections (Hero, FeaturedProjects, ...)
    listing/                  Shared project listing (filters, sort, pagination, map card)
    project/                  Project detail sections
    careers/sections.jsx      Careers sections
    ui/                       Container, Icon (inline SVG set)
  data/                       All page copy and image paths
public/images/                Images exported from Figma, grouped by page
```

## How the data works

All copy and image paths live in `src/data/*.js`. Components read from these files, so text and image changes do not need component edits.

- `src/data/home.js` — homepage copy
- `src/data/images.js` — homepage image map

## Server and Client components

- **Server Components (default):** pages, section layouts, Footer, Highlights, careers sections, listing cards and map card. They render on the server and send no JavaScript for themselves.
- **Client Components (`"use client"`):** only parts that need state or events:
  - `Header` — mobile menu drawer
  - `Hero` — background slider and Buy / Rent / AI tabs
  - `FeaturedProjects`, `FaqConversation` — filter pills and accordion
  - `Listing` — filters, budget range, sort, pagination, saved hearts, mobile filter drawer
  - `ProjectTop` — gallery, enquiry form tabs
  - `PlansAmenities` — About "Read more", floor plan tabs, amenity tabs and show all
  - `Connectivity` — EMI calculator (working EMI formula)
  - `ProjectExtras` — sliders and FAQ accordion
  - `StickyBar` — mobile sticky bottom bar on the project page
- **Dynamic routes** (`[slug]`) use `generateStaticParams` for known slugs, `generateMetadata` for page titles, and `notFound()` for unknown slugs. `params` is a Promise in Next.js 16, so pages use `await params`. Each route exports `instant = false` because it reads `params` (required by Next.js Cache Components).

## Features that work

- Homepage hero slider (6 images, 6 s per slide, pauses when the tab is hidden, stops for reduced motion)
- Homepage project filter pills, FAQ accordion
- Listing: property type, BHK, budget range slider, possession, text search, sort by price, pagination, per-page count, save (heart) toggle, map preview switching on card hover, mobile filter drawer
- Project page: photo gallery, enquiry form (client-side only), floor plan tabs, master plan, amenity tabs with "View all amenities", EMI calculator, same-area and video sliders, FAQ accordion, mobile sticky bar

## Notes and limits

- **Sample data:** The Figma design shows 120 projects in Noida and "12 results" for ACE Group India. Only the projects visible in the Figma frames were exported, so each listing has 4 sample projects. Headings keep the Figma numbers; pagination uses the real items.
- **One sample per template:** One city (`noida`), one developer (`ace-group-india`) and one project (`eldeco-7-peaks`) are implemented. Other slugs return the 404 page.
- **Forms:** There is no backend. The project enquiry form validates fields and shows a thank-you message on the client.
- **Copy:** Figma spellings are kept in some places (for example "Resendential", "Search devloper", "Indoor ganes"). Where Figma text was cut short, short answers were written for the FAQ accordion and marked with comments in `src/data/project.js`. The "4BHK | 2850 sq.ft." floor plan label was changed from Figma's "3BHK | 2850 sq.ft." so it matches the 4BHK tab.
- **Mobile layouts:** The Figma file has a mobile frame only for the project page. Other pages use layouts derived from the desktop frames.
- **Images:** Images are compressed copies of Figma fills (about 32 MB in total). The `design/` folder and `.figma-cache/` are local reference and tooling folders. `.figma-cache/` is gitignored because it holds the Figma token.
- **Not built:** The event popup design (`design/hero/event-popup.webp`) and the "Open positions" job cards variant are not included, since they are not part of the main visible page frames.
