# Prompt 04 — Header, Mobile Menu and Footer

**When:** after Prompt 03.
**Needs from you:** header references `design/hero/header-v*.webp` (already present), logo SVG and footer export from Figma.

---

```
Build the site header and footer from the references and Figma.

HEADER (src/components/layout/Header.jsx, Server Component)
- The header sits ON TOP of the hero image: position absolute, top 0, inside
  the hero wrapper, z-index above the slider. It has a transparent background
  over the hero. If Figma shows a solid header for other pages, add a prop
  variant="overlay" | "solid"; homepage uses "overlay".
- Logo: public/images/logo.svg (exported from Figma), around 132x62 at 1440,
  placed near (102, 32). Wrap in <Link href="/">, alt "InvestoXpert".
- Right side: "Contact Us" pill button. White background, dark text, fully
  rounded, about 152x68 at 1440 with 18px text. Renders as a <Link href="#">
  until I give the real URL. Use the Button component with variant "pill".
- The reference frames show ONLY the logo and Contact Us. Do NOT add a full
  nav bar or extra links unless the Figma frame for the homepage shows them.
- Header does not change between hero slides.

MOBILE MENU (src/components/layout/MobileMenu.jsx, "use client")
- Build only if Figma shows a hamburger on mobile/tablet. If it does:
  hamburger button with aria-expanded and aria-controls; drawer with a close
  button; closes on link click and Escape; locks body scroll; returns focus to
  the hamburger when closed.
- If Figma shows only logo + Contact Us on mobile too, skip the menu and say so.

FOOTER (src/components/layout/Footer.jsx, Server Component)
- Build from the Figma footer export: logo, short description, columns
  (e.g. Most Popular Links: Real Estate In India, Property In India, Real Estate
  Developers In India), any social icons, copyright line.
- All link text in src/data/footer.js: { label, href }. href "#" when no real URL.
- Semantic <footer>, <nav aria-label="Footer"> for link columns.
- Icons from Figma as inline SVG or next/image. Use next/image for the logo.

Responsive:
- Desktop: logo left, Contact Us right, same insets as the reference (~100px).
- Tablet and mobile: follow Figma. Keep the Contact Us button visible and
  at least 44px tall. Logo scales down keeping its ratio.

Verify at 1440, 834 and 390 against the references. Show lint and build output.
Do not report anything as matching unless you checked the code you wrote.
```

## Done when

- Header overlays the hero, logo and Contact Us match the reference position and size.
- Footer matches the Figma export at all 3 widths.
- Mobile menu works with keyboard only (if built).
- `npm run lint` and `npm run build` pass.

## Next

Run `05-hero-slider.md`.
