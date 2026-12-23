# Prompt 11 — Highlights, Offices, FAQ and Page Order

**When:** after Prompt 10. **Needs from you:** Figma exports for the highlights, offices, FAQ, and the full homepage frame for final order.

---

```
Build the last three sections and finish the page composition.

1) HighlightsSection (src/components/sections/HighlightsSection.jsx)
   - Eyebrow: "Latest Highlights"
   - Title: "Moments Of Growth"
   - Text: "Explore our recent milestones, expansions and industry engagements"
   - "View All" link -> "#" for now (data: src/data/highlights.js).
   - Cards from Figma: image, date/tag, title (add fields only if Figma shows
     them). Use next/image with the exported images.
   - Grid layout from Figma (likely 3 columns -> 2 -> 1 or a scroll row).

2) OfficesSection (src/components/sections/OfficesSection.jsx)
   - Text: eyebrow/title "Find us across major cities in India and abroad",
     "Our Office Locations" (exact from Figma).
   - 8 offices in src/data/offices.js (addresses from Figma):
     Noida, Bangalore, Gurugram, Mumbai, Pune, Hyderabad, Kolkata, Dubai.
   - If Figma shows tabs (city selector) or an interactive map/list toggle,
     only that part is "use client"; otherwise a static grid of cards.
   - Card: city name, address, any icon/illustration from Figma. Check if each
     has a "Get directions" link; if yes, use "#".

3) FaqSection (src/components/sections/FaqSection.jsx)
   - Heading: "FAQs" / "Frequently Asked Questions" per Figma.
   - 5 items in src/data/faqs.js, exact questions and answers from Figma
     (the live site's 5 questions are a reference only; follow Figma).
   - Accordion:
     - Preferred: native <details>/<summary> styled with the Figma plus/minus
       icon; first item open if Figma shows it open. Then it stays a Server Component.
     - If Figma shows smooth open/close animation or only one open at a time,
       use a "use client" accordion with aria-expanded, aria-controls, button
       headers, region panels. No library.
     Tell me which you chose and why.

4) Page composition (src/app/page.jsx)
   - Server Component. Import and render sections in the Figma order only:
     Header (in layout or overlay) ->
     <main>
       HeroSlider (with SearchWidget overlay, EventPopup if in scope)
       IntroStrip
       AboutSection
       StatsSection
       CtaBanner
       ValuesSection
       JourneySteps
       TestimonialsSection
       HighlightsSection
       CtaBanner (second instance)
       OfficesSection
       FaqSection
     </main> -> Footer (in layout).
   - Section ids for anchor links (e.g. id="faqs", id="offices").
   - No markup in page.jsx besides the section order and a <main> wrapper.
   - Remove any placeholder components from earlier prompts.
   - Add a temporary test page only if needed; delete before done.

RULES
- Semantic HTML: one <h1> (hero), <h2> for section headings, <h3> inside cards.
- All copy in src/data/*.js.
- Compare with the full homepage frame at 1440, 834 and 390 and list any gaps.

Report lint + build output.
```

## Done when

- Full homepage renders end to end in Figma order with no placeholder left.
- FAQ accordion works with keyboard.
- Offices and highlights match Figma at all 3 widths.
- `page.jsx` has no section markup of its own.
- `npm run lint` and `npm run build` pass.

## Next

Run `12-responsive-qa.md`.
