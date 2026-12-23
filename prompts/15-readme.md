# Prompt 15 — README

**When:** after Prompt 14. **Needs from you:** screenshots at 1440, 834, 390 in `design/screenshots/` (take them after the QA pass).

---

```
Write README.md for the repository. Plain English, short sentences, no filler.

1. Title and one-line description: an assignment recreation of the
   InvestoXpert homepage from the provided Figma design.
2. Tech stack: Next.js (App Router), JavaScript (.jsx), Tailwind CSS/Nothing else.
3. Getting started:
   - Requirements: Node.js 20+ and npm
   - npm install
   - npm run dev  -> http://localhost:3000
   - npm run build / npm start
   - npm run lint
4. Folder structure: short tree with one-line purpose per folder.
5. Implementation approach:
   - Design tokens from Figma as CSS variables + Tailwind theme
   - One component per homepage section, data separated in src/data
   - Hero: all Figma background versions in one slider with a crossfade;
     text side per slide; rotation stops for prefers-reduced-motion
   - Header sits over the hero; search widget overlays the hero
   - Event popup: shown once per session (or not auto-opened, per our decision)
   - next/image and next/font usage
6. SSR and App Router: paste the content of design/notes/ssr-note.md (lightly edited),
   including the list of Client Components and reasons.
7. Responsiveness: test widths 1440 / 834 / 390; how grids collapse; hero and
   search widget on mobile.
8. Accessibility and performance notes (semantic HTML, keyboard support,
   reduced motion, no heavy libraries).
9. Design decisions and limits:
   - links point to "#" because only the homepage is built
   - search and forms do not call a backend
   - popup behavior and where it opens from
   - "Resendential" kept as in Figma (typo) or changed to "Residential" - state which
   - tablet/mobile values derived where Figma had no frame
10. Screenshots: embed design/screenshots/desktop.png, tablet.png, mobile.png.
11. Assignment context: 2-day frontend assignment deliverables.

Do not include secrets, personal tokens or long code blocks.
```

## Done when

- README has every section above, commands match package.json, and screenshots show.
- A reader can clone the repo, install, and run the site using only the README.

## Next

Run `16-git-deploy.md`.
