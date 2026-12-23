# Prompt 09 — CTA Banners and Our Values

**When:** after Prompt 08. **Needs from you:** Figma exports for the CTA banner(s) and the Values section.

---

```
Build the CTA banner and the Our Values section from Figma.

1) CtaBanner (src/components/sections/CtaBanner.jsx, Server Component)
   - Copy (confirm from Figma):
     eyebrow: "Your journey start here"
     title: "Schedule a Free Consultation"
     text: "A home is more than just a place, it's where your story begins.
            We're here to listen, guide, and make your dream home a reality,
            step by step."
     button: "Contact Us"
   - Props: eyebrow, title, text, buttonLabel, buttonHref, backgroundImage (optional),
     variant (default | compact). Data in src/data/cta.js.
   - Background: image or color per Figma, overlay, radius (if card style),
     full-bleed or inside container per Figma. Text and button alignment from Figma.
   - The homepage uses this same component twice (after the hero area, and
     before/after the highlights). If the two instances differ in Figma, use the
     variant prop or a props override; do not copy-paste the component.
   - Button uses the Button component; href "#" for now.

2) ValuesSection (src/components/sections/ValuesSection.jsx, Server Component)
   - Heading "Our Values" if Figma shows it (it may be only an eyebrow).
   - 4 cards in src/data/values.js:
     "Trust & Reliability", "Expert Guidance", "Seamless Experience",
     "Personalized Solutions" with their descriptions from Figma.
   - Each card: icon (from Figma), title, description. Card background, border,
     radius, shadow, padding from tokens. If cards have images instead of icons,
     use next/image with the exported asset.
   - Grid: 4 columns at desktop, 2 at tablet, 1 at mobile (or per Figma).
     Equal heights with h-full where the design aligns cards.

RULES
- <section> with aria-labelledby on the heading.
- All content in data files. No hardcoded JSX strings.
- No "use client".
- Compare against the Figma exports at 1440, 834 and 390 and list the gaps fixed.

Report lint + build output.
```

## Done when

- Both CTA instances use one component; the Values grid matches Figma at all 3 widths.
- Card spacing, radius and icon sizes match tokens.
- `npm run lint` and `npm run build` pass.

## Next

Run `10-journey-testimonials.md`.
