# Prompt 22 — Multi-Page QA, README Update and Deploy

**When:** after Prompts 17–21.
**Needs from you:** nothing new.

---

```
Do a QA pass on the new pages and update the docs and deployment.

ROUTES TO CHECK
/careers
/projects/eldeco-7-peaks
/developers/ace-group-india
/cities/noida
plus the homepage / (must not regress)

1. VISUAL AND LAYOUT (at 1440, 834, 390)
- Compare each page with its reference in design/careers/, design/developer/,
  design/city/ (city and developer are text references - check structure and
  content, not pixels).
- Check both project desktop states: amenities closed and open.
- Check the project mobile reference order and spacing.
- Look for: horizontal overflow, text overlap, image distortion, sticky
  sidebar overlap, the mobile bottom bar covering the footer.
- Section spacing consistent with the homepage tokens.

2. INTERACTION
- Gallery: arrows, thumbnails, keyboard, wrap-around.
- Enquiry form: validation, success message, no network call.
- Floor plan tabs: mouse + arrow keys.
- Amenities: category filter, View all amenities / Show less, aria-expanded.
- EMI calculator: correct result for a known case, 0% rate, empty input.
- Sliders: arrows, touch scroll, dots, disabled ends.
- Filters: every field, search, sort, per-page, pagination, Clear All, empty
  state, page reset on filter change. Mobile filter drawer: Esc, focus trap,
  focus return.
- Accordions: keyboard, one open at a time.
- Header solid variant, menu on mobile, footer links, mobile bottom bar.

3. NAVIGATION AND SEO
- Every internal link points to a route that exists. No link with "#" where the
  page was built. Check: footer links, project cards, city chips, developer
  logos, breadcrumbs, footer CTA.
- Unknown slugs (/projects/unknown, /developers/unknown, /cities/unknown)
  return the 404 page.
- Each new page has a correct <title> and meta description.
- One h1 per page; heading order sane; landmarks header/main/footer.

4. CODE
- One Header, one Footer, one listing component shared across pages.
- No leftover placeholder text, console.log, or unused files from prompts 17-21.
- JS only: no .ts/.tsx files.
- npm run lint and npm run build pass with no errors.

Return a table: page | width | issue | fix | file.
Do not report an issue as fixed unless you changed the code. Mark anything
that needs a Figma value as "BLOCKED - need Figma: ...".

5. DOCS AND DEPLOY (after fixes)
- Update README.md:
  - add the new routes and what each page contains
  - add shared components notes and the mock-data limits (no backend, filtering
    and calculator run in the browser)
  - add the new screenshots (desktop + mobile) for each new page
  - state which pages were built from text-only references and need Figma
    confirmation
  - list the client components added for these pages with the reason
- Commit in logical steps and push to the existing repo after my OK.
- Confirm the Vercel preview redeploys cleanly and the four routes work on the
  live URL.
- Update plan.md round 2 checklist.
Send me: the QA table, changed files, live URLs for the new pages, and the
open-items list.
```

## Done when

- All five routes pass at 1440, 834 and 390 with no overflow.
- All interactions in the list work with mouse, touch and keyboard.
- 404 works for unknown slugs; metadata is set per page.
- README covers all pages and shared components.
- Repo pushed and the preview URL works for every route.
- `npm run lint` and `npm run build` pass.
