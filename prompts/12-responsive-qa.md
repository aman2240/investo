# Prompt 12 — Responsive and Pixel QA Pass

**When:** after Prompt 11. **Needs from you:** Figma frames for 1440, 834 and 390 (or approved tablet/mobile plan).

---

```
Run a QA pass on the homepage and fix what is wrong.

CHECKLIST (go section by section in this order: header, hero, search, popup,
intro, about, stats, CTA, values, steps, testimonials, highlights, offices, FAQ, footer)

1. Visual vs Figma at 1440, 834, 390:
   - spacing, font size, line-height, weight, color, radius, shadow, image crop
   - hero text side/alignment per slide (left for slides 1-4, right for 5-6)
   - hero overlay gradient covers the text side
2. Layout bugs:
   - horizontal overflow at any width (document.scrollWidth > innerWidth)
   - text overlapping images or buttons
   - images stretched or cropped badly (check object-position for faces)
   - grid columns per width match the plan/tokens
3. Performance basics:
   - only the first hero image has priority
   - every next/image has sizes; decorative images have alt=""
   - fonts loaded with next/font, no <link> to fonts
4. Accessibility:
   - one h1; headings in order; landmarks header/main/footer
   - focus visible on tabs, button, inputs, accordion, popup close
   - all icon-only buttons have aria-label
   - popup traps focus and returns it; menu closes on Escape
5. Reduced motion: hero rotation and fade stop.
6. Run: npm run lint, npm run build. Fix every error and warning we caused.

Return a table: section | width | issue | fix | file.
Do not report an issue as fixed unless you changed the code. If something
cannot be fixed without a Figma answer, write "BLOCKED - need Figma value: ...".
```

## Done when

- No horizontal scroll at 1440, 834 or 390.
- Every section checked at all 3 widths against Figma.
- `npm run lint` and `npm run build` pass with no errors.

## Next

Run `13-ssr-note.md`.
