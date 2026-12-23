# Prompt 17 — Multi-Page Foundation

**When:** after homepage prompts 01–16 are done.
**Needs from you:** nothing new. References for the new pages are in `design/careers/`, `design/developer/`, `design/city/`.

---

```
We are adding four pages: /careers, /projects/[slug], /developers/[slug],
/cities/[slug]. First build the shared foundation. Keep JavaScript (.jsx).

1. SITE AND DATA
- src/data/site.js: phone "9880083870", email "info@investoxpert.com",
  address "C-67, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301 (U.P)",
  WhatsApp link, social links, footer columns.
- src/data/projects.js: array of projects. Each:
  { slug, name, developerSlug, citySlug, locality, statusTag, tags: [],
    priceRange, priceFrom, pricePerType, bhk: [], areaRange,
    possession, projectSize, image, gallery: [], description,
    highlights: [], quickFacts: [], floorPlans: [], masterPlan: {},
    amenities: [], connectivity: [], nearby: [], videos: [], insights: [] }
  Include eldeco-7-peaks (full detail from the reference) and at least 4
  other projects for cards and sliders. Mark fields without Figma data as TODO.
- src/data/developers.js: { slug, name, logo, establishedYear, reraRegistered,
  description, projectsCount, website }. Include ace-group-india.
- src/data/cities.js: extend the existing city list with
  { slug, name, projectCount, heroTitle, heroText, description, featuredProjectSlug,
    marketPoints: [{ title, text }] }. Include noida.
- Keep the existing homepage data files.

2. ROUTES (Server Components)
- src/app/careers/page.jsx
- src/app/projects/[slug]/page.jsx
- src/app/developers/[slug]/page.jsx
- src/app/cities/[slug]/page.jsx
- In Next.js 15 params is a Promise: use async page functions and await params.
- Unknown slug: call notFound() from next/navigation.
- Each page exports generateMetadata (title, description) from its data.
- Export generateStaticParams from the dynamic routes.
- Temporary placeholder content is fine in this prompt.

3. SHARED COMPONENTS
- Header: keep the homepage "overlay" variant (logo + Contact Us on the hero).
  Add variant="solid" for inner pages: same logo and Contact Us, solid white
  background with subtle bottom border, plus a hamburger that opens the
  existing MobileMenu below lg. If Figma shows full nav links on inner pages,
  take them from there; until then do not invent links.
- Footer: ONE Footer component for all pages. Update it to the design shown at
  the bottom of the new references:
  left block: logo + "InvestoXpert is one of the fastest growing companies in
  real estate arena offering comprehensive real estate solutions to fulfill
  myriad requirements of customers."
  columns: "Company" (About Us, Careers) | "Contact Us" (Home, Careers,
  About Us, Contact) | "Resources" (Privacy Policy, Blog)
  plus address, phone, email, copyright line.
  Links to pages that exist use real routes; others use "#".
  Remove the old homepage footer markup and reuse this one there too.
- mobile sticky bar: src/components/shared/MobileContactBar.jsx ("use client")
  - fixed bottom, full width, pink accent, shows only below md.
  - label "Contact Us" (add a WhatsApp/call variant only if Figma shows it).
  - add bottom padding to <body> or the page footer on mobile so the bar
    never covers footer content.
- ContactBand.jsx: the light band "Your Dream Home Is Just One Connection Away"
  with subtext, pink button "Connect With Us Today", family image on the right.
- ConversationBand.jsx: dark band "Every Great Investment Starts With A
  Conversation", subtext, two buttons (pink primary, grey secondary), photo.
- QuestionsFaq.jsx: white card with left "Still have questions?" (question
  icon, small text, chat link) and right accordion. Reuse the FAQ logic we
  already built; keep one open item at a time, aria-expanded, + / - icons.
- ProjectCard.jsx: image, tag chip (e.g. "Under Construction"), name, locality,
  price "₹ 2.18 Cr* onwards", BHK, area, possession, project size, short
  description, "Open In Google Map" link, "View Details" link to
  /projects/[slug]. Also a compact variant for sliders.
- FilterPanel.jsx: see prompt 20 for the full field list. Build it now with
  props { variant: "city" | "developer", cities, developers, filters, onChange,
  onClear }. Layout placeholder; real layout comes from Figma.
- Pagination.jsx: page numbers with prev/next and "Show per page: 4 / 12".
- CityChips.jsx: chips Noida, Greater Noida, Gurgaon, Delhi, Faridabad,
  Ghaziabad + "View all".
- DeveloperLogoGrid.jsx: logo cards (text or exported logos): DLF,
  Godrej Properties, Prestige Group, Sobha Realty, Mahindra Lifespaces,
  Lodha Group + "View all".
- EmiCalculator.jsx: see prompt 19.

4. WIRE THE HOMEPAGE LINKS TO REAL ROUTES
- Footer Careers -> /careers; footer Home -> /.
- Project cards on any page -> /projects/[slug].
- City chips -> /cities/[slug]. Developer logos -> /developers/[slug].
- Leave "#" where no page exists (About Us, Blogs, Contact, Privacy).

Verify: lint + build pass, all four routes return 200 for known slugs and 404
for unknown slugs. Show the route list and files created.
```

## Done when

- Four routes render placeholders, known slugs work, unknown slugs call `notFound()`.
- One Header (with two variants) and one Footer serve all pages.
- Shared components listed above exist.
- `npm run lint` and `npm run build` pass.

## Next

Run `18-careers-page.md`.
