# Prompt 03 — Tokens, Fonts and Base UI

**When:** after Prompt 02.
**Needs from you:** `/design/notes/tokens.md` (from Prompt 01). Fill `<font-name>` and `<accent-hex>` if you have them.

---

```
Set up the design foundation from design/notes/tokens.md.

1. src/app/globals.css
   - Add CSS variables for every token: colors (including the pink-red accent
     <accent-hex>), font families, type scale, radii, shadows.
   - Map them in the Tailwind theme (Tailwind v4 @theme) so classes such as
     bg-accent, text-ink, text-hero-title, rounded-card, shadow-card work.
   - Base reset: box-sizing, img display block, heading/paragraph margins,
     body font + antialiasing.
   - html { scroll-behavior: smooth } and a :focus-visible outline style.
   - A .no-scrollbar utility for horizontal scroll rows.

2. Fonts
   - Load <font-name> with next/font (google or local). Apply on <html>.
     Set only the weights the design uses. Add display: "swap".

3. src/app/layout.jsx
   - Export metadata: title "InvestoXpert | Trusted Real Estate Consultants",
     description from Figma/site, favicon from public/.
   - Render <html lang="en">, <body>, then a placeholder shell.

4. src/components/ui/Container.jsx
   - max-width and responsive side padding from tokens. Accept className.

5. src/components/ui/Button.jsx
   - Variants used in Figma (primary pink, white pill "Contact Us", secondary/
     ghost, maybe-later grey). Sizes sm/md/lg. Radius full or 8px per variant.
   - Render <button> by default, or Next <Link> when href is passed.
   - Props: variant, size, href, className, children, ...rest. All typed with JSDoc.

6. src/components/ui/SectionHeading.jsx
   - eyebrow + title (+ optional description), left or center aligned.

7. src/components/ui/Icon.jsx
   - Inline SVG wrapper: props name, className, size. Icons added as needed
     from Figma exports in public/icons or inline paths.

No section markup yet.
Verify: npm run lint and npm run build pass, and show me a temporary preview
(a scratch page is fine, remove it afterwards) with the font, the accent color,
and one Button of each variant.
```

## Done when

- Font and accent color render as in Figma.
- Button variants match the Figma button styles.
- `npm run lint` and `npm run build` pass. No TypeScript files added.

## Next

Run `04-header-footer.md`.
