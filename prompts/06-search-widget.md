# Prompt 06 — Search Widget

**When:** after Prompt 05.
**Needs from you:** reference `design/hero/header-v1.webp` (widget visible on all hero frames), plus Figma values for the dropdown/menu states if shown.

**Reference layout (desktop 1440):** widget spans x 160 to 1280, y about 690 to 920. Tabs strip about 66 tall above a white card about 164 tall.

---

```
Build the hero search widget exactly as in the hero references.

FILES
- src/data/searchOptions.js
  tabs: [{ id: "buy", label: "Buy" }, { id: "rent", label: "Rent" }]
  propertyTypes: current Figma text shows "Resendential" (typo). Put:
    [{ id: "residential", label: "Resendential" }]  // Figma typo: confirm
    plus "Commercial", "Plot" only if Figma lists them. Ask me.
- src/components/hero/SearchWidget.jsx  ("use client")

VISUAL SPEC (confirm numbers in Figma; these are measured from the reference)
- Wrapper: width 100%, max-width 1120, positioned inside/over the hero
  (x 160, bottom edge about 100px above hero bottom at 1440).
  Use position absolute at desktop; static below the text on tablet/mobile.
  z-index above the slider layers.
- Tabs (above the card, left aligned):
  container width ~315px (two tabs), height ~66px, rounded top corners ~12px,
  glassmorphism: translucent white/dark background + backdrop-blur + 1px light border.
  Active tab (Buy): lighter translucent background, white text.
  Inactive tab (Rent): darker translucent, slightly dimmer text.
  Each tab about 150-165px wide. aria: role="tablist"/"tab", aria-selected.
- Card: white background, bottom corners rounded ~14px, no top radius where tabs
  sit, soft shadow if Figma shows one. Three columns inside:
  Col 1 - Type: label "Type" (~16px grey #6B7280), value "Resendential" (~22px dark)
    with chevron-down icon (~20px). Use a native <select> styled to match if the
    Figma shows a native-like control; if Figma shows a custom menu, build a
    button + listbox with keyboard support (ArrowUp/Down, Enter, Esc, Home/End).
    Keep it simple: native select is acceptable for the assignment.
  Divider: 1px vertical line, light grey, about 50px tall.
  Col 2 - Where: label "Where", then a text input with a search icon on the left
    and placeholder "Search locality/landmark" (~22px, grey placeholder).
    Input background transparent, no border, focus ring only.
  Divider again.
  Col 3 - Button: "Browse Properties", about 261 x 72, radius ~8px, bg accent
    pink-red, white text ~20px, weight 500. Hover: slightly darker. Use Button component.
- Paddings: left/right about 40px inside the card; column widths roughly
  35% / 45% / 20% with the button right aligned.

BEHAVIOR
- Tabs switch selected state (aria-selected). No page change.
- Form submit: e.preventDefault(); do nothing (no backend) or router.push("#").
- Keep selected tab + values in useState; no persistence.
- Nothing here may call an API.

RESPONSIVE
- Desktop >= 1024: single row as above, widget absolute over hero.
- Tablet 768-1023: tabs remain on top; card fields in a row if it fits, else
  Type + Where on row 1 and the button full width on row 2. Follow Figma if shown.
- Mobile < 768: tabs full width (2 equal tabs); white card with stacked fields:
  Type, Where, then full-width button. Each field at least 48px tall.
  Widget is in normal flow below the hero text, with side margin ~16px.
- All interactive elements keyboard usable and focus-visible.

Verify at 1440, 834 and 390 against the references. Report lint + build output.
```

## Done when

- Widget matches the references: tabs, glass effect, labels, search icon, button.
- Tab switch works with mouse and keyboard.
- Typing in Where and choosing in Type works; submit does nothing harmful.
- Mobile stacks cleanly with no horizontal scroll.
- `npm run lint` and `npm run build` pass.

## Next

Run `07-event-popup.md`.
