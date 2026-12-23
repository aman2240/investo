# Prompt 05 — Hero Slider (all Figma versions)

**When:** after Prompt 04.
**Needs from you:** clean hero photos exported from Figma into `public/images/hero/hero-1.jpg` ... `hero-6.jpg`. References are in `design/hero/`.

**Slide map from the references (confirm in Figma):**

| Slide | Reference file | Photo | Text side | Overlay |
|---|---|---|---|---|
| 1 | `header-v1.webp` | Couple holding keys | left | dark gradient from left |
| 2 | `header-v2-1.webp` | Couple with garland on ladder | left | dark gradient from left |
| 3 | `header-v2.webp` | Family of four on sofa | left | dark gradient from left |
| 4 | `header-v3-2.webp` | Couple taking a selfie | left | dark gradient from left |
| 5 | `header-v3.webp` | Family with baby | right (right-aligned) | dark gradient on right |
| 6 | `header-v3-1.webp` | Family with baby | right (right-aligned) | stronger dark gradient on right |

---

```
Build the hero with all Figma background versions in one rotating slider.
Use JavaScript (.jsx). No external carousel library.

FILES
- src/data/heroSlides.js
  Array of slides:
  {
    id, image: "/images/hero/hero-N.jpg", alt,
    textSide: "left" | "right",
    textAlign: "left" | "right",
    overlay: "left" | "right" | "right-strong",
    imagePosition: object-position per breakpoint if needed,
    eyebrow, title, titleAccent, paragraph
  }
  Copy from Figma, exactly:
  - eyebrow: "TRUSTED BY 10,000+ PROPERTY BUYERS"
  - title: "India's #1 Real Estate Partner" with "#1" in the accent pink-red
    (render the accent part in a span with text-accent; keep the full H1 in one
    element, not three headings)
  - paragraph: "We don't just help you find a property. From identifying
    high-potential opportunities to supporting you beyond the purchase, we have
    the expertise to help you invest with confidence, across India."
    Keep the 4 line breaks from the reference using <br /> only on desktop
    (hidden on small screens).
  All 6 slides share the same copy; slides 5 and 6 have textSide "right".

- src/components/hero/HeroSlider.jsx  ("use client")
  Structure:
  <section class="relative isolate min-h-[100svh] overflow-hidden" aria-roledescription="carousel" aria-label="InvestoXpert highlights">
    background layers: one per slide, absolute inset-0, next/image fill, sizes="100vw",
      object-cover with slide imagePosition.
      Only slide 0 has priority. Others loading="lazy".
      Non-active layers: opacity-0 pointer-events-none aria-hidden="true".
      Active layer: opacity-100. Transition: opacity 900ms ease-in-out.
    overlay gradient per slide (absolute inset-0), using slide.overlay:
      left:  linear-gradient(90deg, rgba(0,0,0,.75) 0%, rgba(0,0,0,.45) 35%, rgba(0,0,0,0) 65%)
      right: linear-gradient(270deg, rgba(0,0,0,.72) 0%, rgba(0,0,0,.35) 35%, rgba(0,0,0,0) 62%)
      right-strong: same direction, darker start (~.85). Read exact stops from Figma if shown.
    content container: max width 1120, side padding 160 at 1440 (use Container tokens).
      Text block:
        - textSide "left": normal flow, left aligned, padding-top ~170px from top.
        - textSide "right": positioned on the right half, right aligned.
        - Anchor the text so the eyebrow sits ~170px from the top and the search
          widget starts ~690px from the top at 1440x1024. The search widget is NOT
          inside the slider; leave space for it (or accept it as a sibling overlay).
      Text block transitions when slide changes: fade + tiny translate (8px),
      duration ~400ms. Do not cross-slide the text across the screen.
    children: {children} slot for the SearchWidget overlay (prompt 06 will add it)
    Header (prompt 04) sits above the slider as a sibling with z-10.

  State and timing:
  - index state; useEffect interval of 6000ms; crossfade only.
  - Clear interval on unmount. Pause when document.hidden is true (visibilitychange).
  - prefers-reduced-motion: reduce -> no interval, no transitions, slide 0 only.
  - No dots, no arrows (reference shows none). Add only if Figma shows them.
  - No layout shift: hero height is fixed by CSS, not by slide content.

  Accessibility:
  - Only the active slide's text is exposed (inactive text layers aria-hidden).
  - H1 exists once: the active slide's title is the only <h1> on the page.

- Responsive:
  - Desktop >= 1024: as the references (text side per slide).
  - Tablet 768-1023: text always left, overlay "left", search widget below text.
  - Mobile < 768: text always left and left-aligned, overlay left/bottom,
    heading ~32-36px, paragraph ~16px, line breaks removed, hero min-height ~700px
    or Figma mobile value. Use the mobile export when I provide it; until then
    implement this plan and mark it "to confirm".
  - Keep the photo's focal person visible: adjust object-position per breakpoint
    (e.g. "70% center" on mobile for left-text slides).

Deliver lint + build output and a short note on what to check visually.
```

## Done when

- All 6 slides rotate with a smooth crossfade, about every 6 seconds.
- Slides 1–4 have left text and a left overlay. Slides 5–6 have right, right-aligned text and a right overlay.
- Header and search widget never move between slides.
- Reduced motion stops the rotation.
- `npm run lint` and `npm run build` pass.

## Next

Run `06-search-widget.md`.
