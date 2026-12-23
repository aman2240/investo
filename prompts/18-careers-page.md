# Prompt 18 — Careers / Culture Page (`/careers`)

**When:** after Prompt 17.
**Reference:** `design/careers/culture-v1.webp` (full desktop page). Copy is small: confirm exact text in Figma. Content in `src/data/careers.js`.

---

```
Build the Careers page at /careers from design/careers/culture-v1.webp.
Server Component page. Only interactive parts get "use client" (none, unless
you add a slider the reference shows). Content in src/data/careers.js.

FILE STRUCTURE
- src/app/careers/page.jsx (Server Component): imports the section components below.
- src/components/careers/: Hero.jsx, TeamGrid.jsx, HowWeWork.jsx,
  CultureHighlights.jsx, WhyJoin.jsx, WhatMakesUsDifferent.jsx,
  ChampionAwards.jsx, TeamVoices.jsx, RatingsSection.jsx, BuildFutureCta.jsx

SECTIONS (top to bottom, verify each against the reference and Figma)

1. Header: existing Header variant "overlay" (logo + Contact Us) over the hero.

2. Hero
   - Full-bleed dark team photo (export from Figma to public/images/careers/).
   - Dark overlay so white text reads clearly.
   - Centered title "Where Ambition Finds Purpose" (h1, large, bold, white).
   - Paragraph under it (from reference/Figma): "At InvestoXpert, we're not
     just building careers—we're building futures. Join a team that values
     innovation, integrity, and collaboration, and grow with us on a journey
     where your ambition truly finds its purpose."
   - No buttons in the hero.

3. TeamGrid
   - 3 x 3 cards (9 leaders). Each card from data: photo (rounded rect),
     name, role, short quote with a pink quote mark. Layout: photo left,
     text right inside each card, as in the reference.
   - Tablet 2 columns, mobile 1 column (or horizontal scroll if Figma shows it).

4. HowWeWork
   - Centered heading "How We Work Together" + short intro.
   - 3 rows: 01 Work Together, 02 Learn Continuously, 03 Grow with Confidence
     (confirm titles in Figma). Each row: big pale number, photo with rounded
     corners, title, paragraph. Rows alternate image left / image right as in
     the reference; stacked one column on mobile with the number above.

5. CultureHighlights
   - Left column: heading "Culture & People Highlights" + paragraph.
   - Right: photo collage using CSS grid with about 9 images, rounded corners,
     small gaps. Export every image from Figma; lazy load with next/image sizes.
   - Mobile: heading on top, collage in 2 columns.
   - Make the collage with grid-area spans, no absolute positioning.

6. WhyJoin
   - Eyebrow with a small pink badge if shown in the reference.
   - H2 "Why Join the Investoxpert Team?" + subtext.
   - Layout: left tall image card; right column with two stacked dark cards
     ("Work with Visionaries", "Unlock Your Potential") and one wide dark card
     below spanning both columns ("Diversity & Inclusion").
   - Each card: icon, title, text. Dark cards use the design tokens for the
     dark surface; read exact colors from Figma.
   - Mobile: all cards stacked, image first.

7. WhatMakesUsDifferent
   - H2 "What makes Investoxpert different" + intro paragraph.
   - Left: 6 numbered items (01–06) with pink number circles, title and short
     text. Copy exact from Figma.
   - Right: image card with a small white caption card overlaying the lower
     left: "InvestoXpert awarded Real Estate Company of the Year 2024"
     (confirm exact caption).
   - Mobile: list first, image below.

8. ChampionAwards
   - Text block: small label + "People, Passion, Purpose" heading + paragraph,
     photo on the right, rounded corners.
   - Below: "Our Core Values" label and 6 value items with icons (confirm the
     6 value names from Figma). Grid 3 x 2 desktop, 2 columns tablet, 1 mobile.

9. TeamVoices
   - Centered H2 "Hear from Our Team".
   - 3 testimonial cards: avatar, name, role, quote. White cards, soft shadow
     or border from tokens. Equal height.
   - A pill button/link "Life at InvestoXpert" below (href "#" unless Figma
     gives a URL).

10. RatingsSection
   - H2 "Trusted by the People Who Work Here" + subtext "Authentic employee
     reviews from independent platforms."
   - 2 platform cards side by side (AmbitionBox, Glassdoor): platform logo,
     rating (e.g. 4.6 / 4.0), 5 stars, "Based on ... reviews" line, and a
     button ("View on AmbitionBox", "View on Glassdoor") -> href "#".
     Confirm numbers and the exact wording in Figma. Do not invent counts.
   - Mobile: stacked.

11. BuildFutureCta
   - Light gradient band with heading "Ready to Build Your Future?", short
     text, two buttons (pink primary + secondary; labels from Figma),
     and a row of small benefit items with icons if shown.
   - Use the shared Button component.

12. Footer: shared Footer + MobileContactBar (from Prompt 17).

RULES
- Semantic sections with aria-labelledby on each heading. Only one h1 (hero).
- All copy in src/data/careers.js.
- Images exported from Figma, next/image with sizes; decorative photos alt="".
- Compare at 1440 and 390 with the reference and list gaps fixed.
- If a section in the reference is missing from my export or Figma, write
  "NEEDS FIGMA CHECK" in the report and skip it.
Report lint + build output.
```

## Done when

- `/careers` has all sections in reference order with the shared header and footer.
- Team grid, dark cards, collage and ratings cards match the reference.
- Works at 1440 and 390 with no horizontal scroll.
- All copy lives in `src/data/careers.js`.
- `npm run lint` and `npm run build` pass.

## Next

Run `19-project-page.md`.
