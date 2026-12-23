# Prompt 10 — Journey Steps and Testimonials

**When:** after Prompt 09. **Needs from you:** Figma exports for journey steps (and its slider/tabs state if any) and the testimonials section.

---

```
Build the journey steps and testimonials sections from Figma.

1) JourneySteps (src/components/sections/JourneySteps.jsx)
   - Eyebrow: "Building lasting relationships, not transactions"
   - Title: "Unlock the Door to Your Dream Home"
   - 6 steps in src/data/steps.js, exact copy and order:
     1 Select Property - Find the Perfect Match
     2 Meet Our Expert - Guidance at Every Step
     3 Visit Property - Experience it Yourself
     4 Buy Property - Seamless Documentation
     5 Loan Assistance - Easy Financing Options
     6 Customer Support - Here for You Always
     Each with its description and icon/emoji/image exactly as Figma shows.
   - Use an ordered list <ol> with <li> per step. Number badge style from Figma.
   - Layout: if Figma shows a static grid (3x2 desktop, 2x3 tablet, 1 column
     mobile), build it statically (Server Component). If Figma shows a slider
     with arrows/pagination, mark it "use client", implement horizontal
     scroll-snap with arrow buttons, keyboard support and aria, no library.
     Tell me which one Figma shows before choosing.
   - The live site repeats step 1 after 6 - that is a layout artifact. Follow Figma.

2) TestimonialsSection (src/components/sections/TestimonialsSection.jsx)
   - Heading area: "Mera Ghar, Meri Kahani" / "Testimonials" as in Figma.
   - Cards in src/data/testimonials.js: { id, thumbnail, name, videoUrl? }.
     Use Figma exported thumbnails. Use placeholder items only if Figma has no
     real data; say so.
   - Card: thumbnail with rounded corners + play button overlay. Clicking play:
     if Figma shows a modal player, open a dialog (role="dialog", Esc close,
     focus return, no autoplay with sound). If no modal in Figma, keep the card
     as a visual only (button with aria-label, no action) and note it.
   - Row layout: If Figma shows a horizontal card row > viewport width, use a
     horizontal scroll row with snap and hidden scrollbar, plus optional arrow
     buttons. Only this part becomes "use client".
   - If the row wraps statically, keep it a Server Component.

RULES
- Minimal client boundaries. Explain each "use client" in one line.
- All content from data files.
- Compare at 1440, 834 and 390 and list fixes.

Report lint + build output.
```

## Done when

- Both sections match Figma at all 3 widths.
- Journey uses `<ol>`; testimonials play buttons have accessible names.
- Any slider works with mouse, touch and keyboard.
- `npm run lint` and `npm run build` pass.

## Next

Run `11-highlights-offices-faq.md`.
