# Prompt 07 — Event Popup ("Property Expo 2026")

**When:** after Prompt 06.
**Needs from you:** reference `design/hero/event-popup.webp`. Check in Figma if this popup is part of the homepage flow or a separate "Event Page" frame.

---

```
Build the Property Expo popup from design/hero/event-popup.webp.

FILE
- src/data/eventPopup.js  (all copy and image paths)
- src/components/hero/EventPopup.jsx  ("use client")

CONTENT (exact from the reference)
- Eyebrow label: "InvestoXpert" (small, accent pink-red)
- Title: "PROPERTY EXPO" (white, bold, ~36px, uppercase) on line 1 and
  "2026" (accent pink-red, same size) on line 2. Use one heading element.
- Paragraph: "Meet leading developers, explore exclusive projects, and get
  one-on-one guidance from our real estate experts."
- Info rows with icons (calendar, clock, location pin - export icons from Figma):
  1) "25 August 2026"  /  "Sunday"
  2) "10:00 Am - 6:00 Pm"  /  "IST"
  3) "Noida"  /  "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305."
- Buttons in a right column:
  "Register Now" - accent pink-red, white text, about 232x48, radius ~8px.
  "Maybe Later" - grey (#A3A3A3-ish, read from Figma), white text, same size.
- Close button: white circle with dark X, top-right over the banner image.

LAYOUT (from reference, card ~692 wide at 1440)
- Backdrop: fixed inset-0, black at ~55% opacity, z-50. Clicking the backdrop
  closes the popup.
- Card: centered, radius ~16px, overflow hidden, white body, max-height 90svh
  with internal scroll on small screens.
- Top banner (~220px tall): two halves.
  Left half (dark navy/black gradient): eyebrow + title + paragraph in white,
  padding ~28px.
  Right half: photo of sunset towers over a city (export from Figma to
  public/images/event-banner.jpg), cover.
- On mobile: banner image as background with a dark gradient, text on top,
  or stacked per Figma. Keep the info rows as icon + text and make the two
  buttons full width stacked (Register Now first, Maybe Later second).
- Body: padding ~28px; left column with the 3 info rows (icon left, 2 text
  lines right: main bold-ish dark ~18px, secondary grey ~13px); right column
  with the 2 buttons stacked with ~16px gap, about 40% width.

BEHAVIOR
- Show on first page load only if Figma/homepage shows it auto-open. Otherwise
  keep the component and do not render it by default; note this in README.
- Close triggers: X button, "Maybe Later", backdrop click, Escape key.
- "Register Now": preventDefault and close, or link to "#" - no backend.
- Lock body scroll while open. Focus moves into the dialog on open (close
  button or dialog) and returns to the trigger after close if a trigger exists.
- Dialog a11y: role="dialog", aria-modal="true", aria-labelledby pointing to the
  title. Trap Tab focus inside the card while open.
- Do not reopen in the same session: sessionStorage key "ix-event-popup".
- Animate: fade in of backdrop + scale/fade of card, ~200ms. Skip when
  prefers-reduced-motion: reduce.

Verify against the reference at 1440 and at 390. Report lint + build output.
```

## Done when

- Popup matches the reference: banner split, title colors, info rows, icons, buttons, close button.
- Backdrop dims the hero behind it.
- Escape, backdrop click, X and "Maybe Later" all close it. Focus is trapped while open.
- Works at desktop and mobile widths without clipping.
- `npm run lint` and `npm run build` pass.

## Next

Run `08-intro-about-stats.md`.
