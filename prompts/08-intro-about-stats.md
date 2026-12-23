# Prompt 08 — Intro Strip, About and Stats

**When:** after Prompt 07. **Needs from you:** Figma exports for these three sections (desktop + mobile).

---

```
Build these three homepage sections from the Figma exports.
If a section does not exist in the Figma homepage frame, skip it and tell me.

1) IntroStrip (src/components/sections/IntroStrip.jsx, Server Component)
   - Copy: "Your dream home is just one connection away, let us bridge the gap
     to your perfect space" (confirm exact Figma text).
   - Avatar group from Figma exports: overlapping circles, use next/image with
     sizes, negative margin overlap from tokens. alt="" (decorative).
   - One sentence only. No buttons.

2) AboutSection (src/components/sections/AboutSection.jsx, Server Component)
   - Copy: "Your Trusted Guide in Real Estate Investments" + the paragraph about
     expert guidance for buyers, investors and NRIs (confirm exact Figma text).
   - Layout from Figma: image side, text side, column order, image radius/shape.
     Use next/image with the exact aspect ratio.
   - Heading level <h2>. A short eyebrow if Figma shows one.
   - Content in src/data/about.js. Copy exactly.

3) StatsSection (src/components/sections/StatsSection.jsx, Server Component)
   - Three items from src/data/stats.js:
     "Projects Listed", "Repeat Customers", "Real Estate Experts"
     (use the exact numbers/labels from Figma, not live counters).
   - Each item: icon, number, label, one-line description (per Figma).
   - If Figma shows "+" after numbers, keep it in the data.
   - No animation counters unless Figma asks for it.

RULES
- Semantic tags: <section> with aria-labelledby pointing to its heading.
- All copy in data files; no hardcoded strings in JSX.
- Mobile-first Tailwind. For each section state the column layout at 1440,
  834 and 390 and confirm it matches the Figma exports you were given.
- No "use client" in these files.

Report lint + build output and what you compared against.
```

## Done when

- All three sections match their Figma exports at 1440, 834 and 390.
- Copy is exact; numbers are hardcoded from Figma.
- Public page shows the sections in the right order (after the hero).
- `npm run lint` and `npm run build` pass.

## Next

Run `09-cta-values.md`.
