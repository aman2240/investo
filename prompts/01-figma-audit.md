# Prompt 01 — Figma Audit, Tokens and Assets

**When:** first thing on Day 1, before any code.
**Needs from you:** Figma open in a browser. Reference frames are already in `design/hero/`. Add exports for the other homepage sections as you get them.

---

```
You are helping me recreate the InvestoXpert homepage from Figma in Next.js
(App Router, JavaScript). Do NOT write app code in this step.

Inputs:
- design/hero/*.webp : reference frames for the header, 6 hero versions and the event popup
- Figma file: https://www.figma.com/design/JQF99N8wqdjJP60cE1ZOCs/Investoxpert-Final?node-id=0-1
  (I will paste any Dev Mode values or extra screenshots you ask for)

Task 1 - Write design/notes/inventory.md:
1. List every homepage section top-to-bottom with its exact copy: headings,
   paragraphs, labels, button text, list items, addresses, FAQ text.
2. For each section: layout at desktop (1440), tablet (834), mobile (390) -
   columns, alignment, image side, card count per row, what is hidden.
3. Mark the hero entries: for each of the 6 header versions give file name,
   photo description, text side (left/right), overlay side, and whether the
   text is left- or right-aligned.
4. For the event popup: list every text line, icon, button and its actions.
5. Mark sections NOT on the homepage as "out of scope".
6. Use "NEEDS FIGMA CHECK" for anything not visible. Do not guess.

Task 2 - Write design/notes/tokens.md:
- Colors: name, hex, usage. Include the pink-red accent and the "#1" color.
- Font family, weights, type scale (name -> size / line-height / weight /
  letter-spacing) for desktop and mobile.
- Spacing, section vertical padding, container max width and side padding at
  1440 / 834 / 390.
- Radii, borders, shadows, button styles and states.
- Breakpoint plan for Tailwind (mobile-first).
- Exact CSS variables and Tailwind theme names we will create.

Task 3 - Write design/notes/assets.md:
- Every image and icon needed: Figma export name, target path under public/,
  format, pixel size, alt text.
- Flag the 6 hero backgrounds: they must be exported from Figma as clean photos
  WITHOUT text baked in. The design/hero/*.webp files are reference only.
- Ask me for anything you cannot see in the exports.

Keep all three files short, as tables.
```

## Done when

- `design/notes/inventory.md`, `tokens.md` and `assets.md` exist.
- Hero slide table lists all 6 versions with text side and overlay.
- Every unknown is marked `NEEDS FIGMA CHECK` or `TBD`.

## Next

Send me the list of values and images you still need from Figma. Then run `02-scaffold.md`.
