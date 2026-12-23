# Prompt 13 — SSR and App Router Note

**When:** after Prompt 12. **Needs from you:** nothing.

---

```
Write design/notes/ssr-note.md (and keep it ready to paste into the README).
Plain English, short sentences, about 12-15 lines, three short sections:

1. SSR in the Next.js App Router
   - HTML for the page is created on the server for each request.
   - The browser receives ready HTML, shows it, then React makes it interactive
     (hydration).
   - Server Components run only on the server and send no JavaScript to the browser.

2. Server vs Client Components
   - "use client" marks a component that needs state, effects or browser events.
   - Client Components are still pre-rendered on the server; they add JS to load.
   - Data passed from a Server Component to a Client Component must be
     serializable (strings, numbers, arrays, objects).

3. How this homepage uses it (reference real files)
   - Server Components: app/page.jsx, Header, Footer, all sections in
     components/sections, data files.
   - Client Components: list the exact files we marked "use client" and the
     one-line reason for each (HeroSlider, SearchWidget, EventPopup,
     MobileMenu if built, FAQ/slider if stateful).
   - Result: the page content is in the server HTML (good for SEO and first
     paint) and only the interactive widgets ship JavaScript.

Do not include code snippets longer than 3 lines. No marketing words.
```

## Done when

- `design/notes/ssr-note.md` exists and matches the real files in the repo.
- Every `"use client"` file in the repo is listed with a reason.

## Next

Run `14-code-quality.md`.
