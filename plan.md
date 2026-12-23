# InvestoXpert — Build Plan (Next.js + JavaScript)

**Assignment:** Recreate the InvestoXpert pages from the Figma file. Ship with a GitHub repo and a README.

**Figma file:** `https://www.figma.com/design/JQF99N8wqdjJP60cE1ZOCs/Investoxpert-Final?node-id=0-1`

**Stack:** Next.js (App Router) + **JavaScript** (`.jsx`, no TypeScript) + Tailwind CSS. Path alias in `jsconfig.json`.

**Use:** each prompt is a separate file in `prompts/`. Paste one at a time in number order. Every prompt has a "done when" test.

---

## Round 1 — Homepage (prompts 01–16)

Homepage is the priority. It has full image references for the header, hero, popup and every section. This round is unchanged.

| Ref | What it shows |
|---|---|
| `design/hero/header-v1.webp` … `header-v3.webp` | 6 hero backgrounds, text left on 4, text right on 2 |
| `design/hero/event-popup.webp` | Property Expo 2026 popup |
| Live site text | Content for sections below the hero |

See sections 2–8 below for the homepage rules, inventory and checklist.

---

## Round 2 — Other pages (prompts 17–22)

New references are in `design/careers/`, `design/developer/` and `design/city/`.

| Page | Route | References | Quality of reference |
|---|---|---|---|
| Careers / Culture | `/careers` | `design/careers/culture-v1.webp` (full desktop page) | Image, long page. Copy is small: confirm exact text in Figma. |
| Project detail | `/projects/[slug]` | `design/developer/project-desktop-amenities-closed.webp`, `project-desktop-amenities-open.webp`, `project-mobile.webp` | Full desktop (two states) + mobile. Strong reference. |
| Developer profile | `/developers/[slug]` | `design/developer/developer-page-v1.webp` + `.txt` | Full desktop page. |
| City listing | `/cities/[slug]` | `design/city/city-page-update.webp` + `.txt` | Full desktop page. |

**Shared layout for Developer and City pages:** light grey page background; white header with black "Contact Us" pill; three-column listing (left sticky filter card, middle results list with pagination card, right sticky map with a floating project preview card); pink-bordered info card; two cards "Real Estate Across India" and "Leading Real Estate Developers"; black footer. Both pages share one listing component.

**Still missing references:** mobile frames for Careers, Developer and City pages; mobile frame details for the homepage sections below the hero; clean asset exports (hero photos, logos, icons, section images) and exact Figma tokens (font family, colors, spacing). See the open questions at the top of `prompts/`.

### What the round 2 references contain

**Careers page** (`culture-v1.webp`), top to bottom:
1. Overlay header (logo + Contact Us).
2. Dark hero photo of the team in an auditorium; centered title "Where Ambition Finds Purpose" + one paragraph.
3. Team / leadership grid: 3 × 3 cards with photo, name, role, short quote.
4. "How We Work Together" + intro; 3 numbered blocks (01, 02, 03) with image and text side by side, zigzag.
5. "Culture & People Highlights": heading + paragraph on the left, photo collage (about 9 images) on the right.
6. "Why Join the Investoxpert Team?": left tall photo card, right stacked dark cards: "Work with Visionaries", "Unlock Your Potential", plus a wide "Diversity & Inclusion" card.
7. "What makes Investoxpert different": left heading + intro + 6 numbered points; right image card with an award caption (Real Estate Company of the Year 2024).
8. "The Culture Champion Awards": "People, Passion, Purpose" text block + photo, then a list of core values (6 items).
9. "Hear from Our Team": 3 quote cards + a link/button ("Life at InvestoXpert").
10. "Trusted by the People Who Work Here": 2 review cards (AmbitionBox, Glassdoor) with rating, stars and link.
11. Light gradient CTA "Ready to Build Your Future?" with two buttons.
12. Footer; sticky bottom "Contact Us" bar on mobile.

**Project detail page** (Eldeco 7 Peaks Residences; desktop closed/open + mobile), top to bottom:
1. Header over hero. Hero gallery: large photo with arrows + thumbnail column; small tags (RERA, Trending); breadcrumb.
2. Right sidebar in hero: enquiry card "We Are Here To Help You!" (Name, Mobile, Email, consent checkbox, Submit, call/WhatsApp line) + QR card "Scan & Get Project Brochure".
3. Title block: H1 project name, BHK / area / price range, location links.
4. Highlights strip: dark "50,000+" customers band + pink box with possession date and 3 payment milestones.
5. Quick facts row: 5 icon + label items.
6. "About The Project": text + Read more + image.
7. "Floor Plans": type tabs, plan cards with area/price, "Get Floor Plan" / "Site Plan" buttons. Next to it: "Master Plan" with map image, legend and pink "Request Master Plan" button.
8. "Amenities": category filter, icon grid. **Two states in the references:** closed (12 items + "View all amenities") and open (24 items + "Show less").
9. Three cards in one row: "Connectivity" (map + travel chips), "Nearby Places" (icon list + distance), "Loan EMI Calculator" (price, down payment, rate, tenure, pink button, monthly EMI result).
10. "About The Developer": paragraph, "Visit website" link, large ELDECO logo.
11. "Properties In The Same Area": horizontal card slider with arrows and dots.
12. "Videos": horizontal video thumbnail slider with play buttons.
13. "Project Insights": 2 article cards.
14. Light band "Your Dream Home Is Just One Connection Away" + pink "Connect With Us Today" + family image.
15. Dark band "Every Great Investment Starts With A Conversation" + 2 buttons + photo.
16. "Still have questions?" white FAQ card (left title + right accordion).
17. Footer; sticky bottom "Contact Us" bar on mobile.

**Developer page** (ACE Group India; text only): results header ("12 results for "ACE Group India""), filter panel (Location, Developers, Budget slider, Property type, BHK, Possession, More Filters, developer search, Clear All), project cards grid with pagination and "Show per page", developer info panel ("Established in 2010", "RERA Registered", "About ACE Group India"), "Discover Leading Real Estate Developers in India" (4 info cards), "Real Estate Across India" city chips, "Leading Real Estate Developers" logos + View all, contact CTA, footer.

**City page** (Noida; text only): hero "Find The Best Project In Noida" + paragraph + featured project card (Experion Saatori), "120 Projects in Noida" + "Sort by: Price: Low To High", filters (same panel, label "Search properties"), project grid + pagination, "About Noida Real Estate Market" + paragraph + 4 points (Strategic Location, Infrastructure, Investment Potential, Lifestyle & Amenities), city chips, developer logos, contact CTA, footer.

### Rules for round 2

1. **Reuse before you build.** Header, Footer, Button, Container, Icon, ProjectCard, filter panel, FAQ and CTA bands are shared. Add props, do not copy files.
2. **Mock data, no backend.** Projects, developers, cities and careers content live in `src/data/*.js`. Filters, sorting, pagination, gallery, tabs, accordion and EMI calculator work on the client with that data.
3. **Dynamic routes are Server Components.** `/projects/[slug]`, `/developers/[slug]`, `/cities/[slug]` use `generateStaticParams` (or read params on the server), call `notFound()` for unknown slugs, and set `generateMetadata`. Server components render static text; only interactive widgets get `"use client"`.
4. **Dropdowns, tabs, sliders, modals, sticky mobile bar** are Client Components with keyboard support.
5. **Links become real routes:** project card "View Details" → `/projects/[slug]`; city chips → `/cities/[slug]`; developer logo cards → `/developers/[slug]`; footer Careers → `/careers`. Use `#` only where no page exists.
6. **No invented values.** Where the reference is text-only, use tokens and shared styles, then mark gaps as "NEEDS FIGMA CHECK".

### New folder structure (added in round 2)

```
src/
  app/
    careers/page.jsx
    projects/[slug]/page.jsx
    developers/[slug]/page.jsx
    cities/[slug]/page.jsx
  components/
    shared/Header.jsx            # variant: overlay (home, careers) | solid (inner pages)
    shared/Footer.jsx            # single footer for all pages
    shared/ProjectCard.jsx
    shared/DeveloperCard.jsx
    shared/CityChips.jsx
    shared/Pagination.jsx
    shared/SortSelect.jsx
    shared/filters/FilterPanel.jsx      "use client"
    shared/filters/BudgetSlider.jsx     "use client"
    shared/MobileContactBar.jsx  "use client"
    shared/ContactBand.jsx       # light "Your Dream Home..." band
    shared/ConversationBand.jsx  # dark "Every Great Investment..." band
    shared/QuestionsFaq.jsx      # "Still have questions?" card
    careers/*.jsx                # one file per careers section
    project/*.jsx                # ProjectGallery, EnquiryCard, QuickFacts,
                                 # AboutProject, FloorPlans, MasterPlan, Amenities,
                                 # ConnectivityCard, NearbyPlaces, EmiCalculator,
                                 # AboutDeveloper, SameAreaSlider, VideosSlider,
                                 # ProjectInsights
    listings/*.jsx               # DeveloperAbout, DiscoveryCards, DeveloperLogos,
                                 # CityMarketInfo, FeaturedProject
  data/
    careers.js  projects.js  developers.js  cities.js  site.js
public/
  images/careers/  images/projects/  images/developers/  images/cities/
design/
  careers/  developer/  city/        # references are already copied here
```

### Round 2 schedule (after the homepage is done)

| When | Work | Prompt |
|---|---|---|
| Block 1 | Shared header/footer variants, ProjectCard, routes, data model | 17 |
| Block 2 | Careers page, all sections | 18 |
| Block 3 | Project detail page, top half (gallery, sidebar, title, strips) | 19a (in 19) |
| Block 4 | Project detail page, lower half (plans, amenities, calculator, sliders, bands) | 19b (in 19) |
| Block 5 | Developer page + City page (shared listing pieces) | 20, 21 |
| Block 6 | QA at 1440 / 834 / 390, links, README update, deploy | 22 |

### Round 2 done checklist

- [ ] `/careers` matches `culture-v1.webp` at desktop; mobile follows the shared mobile rules
- [ ] `/projects/eldeco-7-peaks` matches both desktop states (amenities closed and open) and the mobile reference
- [ ] Amenities open/closed toggle works with keyboard
- [ ] EMI calculator computes a monthly EMI and formats it in INR
- [ ] Gallery, floor-plan tabs, same-area slider, video slider work with mouse, touch and keyboard
- [ ] `/developers/ace-group-india` shows header, filter panel, results grid, pagination, info cards, city chips, developer logos
- [ ] `/cities/noida` shows hero + featured project, listing with sort, filters, pagination, market info, chips, logos
- [ ] Filters, sort, pagination and per-page work on mock data
- [ ] Unknown slug shows the 404 page (`notFound()`)
- [ ] Every new page has `generateMetadata`
- [ ] Links between pages resolve; no `#` where a page exists
- [ ] Sticky mobile "Contact Us" bar does not cover the footer content
- [ ] One Header and one Footer component across all pages
- [ ] Lint, build and QA pass

---

## Homepage rules (round 1, kept for reference)

### Layout measured from the hero references (desktop 1440) — confirm in Figma

| Element | Measure |
|---|---|
| Hero frame | Full bleed, about 1024 tall at 1440; `min-height: 100svh` on desktop |
| Logo | Top-left at about (102, 32), about 132 × 62 |
| Contact Us pill | Top-right at about (1190, 30), about 152 × 68, radius full, white bg |
| Eyebrow | "TRUSTED BY 10,000+ PROPERTY BUYERS", about 28px, uppercase, white |
| H1 | "India's #1 Real Estate Partner", about 60px, weight 700, white, "#1" in pink-red |
| Paragraph | 4 lines, about 24px, line-height about 1.55, max-width about 620px |
| Search widget | x 160 to 1280, y about 690 to 920 |
| Browse button | About 261 × 72, radius about 8px, pink-red bg |
| Accent color | Pink-red, about `#E5194B` — read the exact hex from Figma |

### Hero slider rules

- One `HeroSlider` with all 6 Figma backgrounds; background layers crossfade with `opacity` (~900ms).
- Text side per slide: left for slides 1–4, right and right-aligned for slides 5–6.
- Header and search widget never move. No dots or arrows unless Figma shows them.
- About 6s per slide. Pause when the tab is hidden. `prefers-reduced-motion: reduce` stops rotation and fade.
- Only the first slide image has `priority`.

### Popup rules

- Card about 692 wide at 1440, radius about 16px; banner image left dark text / right photo; 3 info rows; "Register Now" and "Maybe Later"; close X.
- Backdrop black ~55%. Close on X, Maybe Later, backdrop and Escape. Focus trap, scroll lock, `sessionStorage` "ix-event-popup".
- Auto-open only if the homepage frame in Figma shows it.

### Page inventory (homepage)

| # | Section | Component | Prompt |
|---|---|---|---|
| 1 | Header: logo, Contact Us, mobile menu | `Header.jsx`, `MobileMenu.jsx` | 04 |
| 2 | Hero slider | `HeroSlider.jsx` | 05 |
| 3 | Search widget | `SearchWidget.jsx` | 06 |
| 4 | Event popup | `EventPopup.jsx` | 07 |
| 5 | Intro strip | `IntroStrip.jsx` | 08 |
| 6 | About | `AboutSection.jsx` | 08 |
| 7 | Stats | `StatsSection.jsx` | 08 |
| 8 | CTA banner | `CtaBanner.jsx` | 09 |
| 9 | Our Values | `ValuesSection.jsx` | 09 |
| 10 | Journey steps | `JourneySteps.jsx` | 10 |
| 11 | Testimonials | `TestimonialsSection.jsx` | 10 |
| 12 | Latest Highlights | `HighlightsSection.jsx` | 11 |
| 13 | Second CTA banner | reuse `CtaBanner` | 09 |
| 14 | Offices | `OfficesSection.jsx` | 11 |
| 15 | FAQ | `FaqSection.jsx` | 11 |
| 16 | Footer | `Footer.jsx` | 04 |

Not built unless references arrive: About Us, Blogs, Contact, individual blog post.

---

## Prompt index

| File | Goal |
|---|---|
| `01-figma-audit.md` | Inventory, tokens, assets |
| `02-scaffold.md` | Next.js JavaScript project |
| `03-tokens-ui.md` | Tokens, fonts, base UI |
| `04-header-footer.md` | Homepage header, menu, footer |
| `05-hero-slider.md` | Hero with all versions |
| `06-search-widget.md` | Hero search widget |
| `07-event-popup.md` | Property Expo popup |
| `08-intro-about-stats.md` | Intro, About, Stats |
| `09-cta-values.md` | CTA banners, Values |
| `10-journey-testimonials.md` | Journey steps, Testimonials |
| `11-highlights-offices-faq.md` | Highlights, Offices, FAQ, page order |
| `12-responsive-qa.md` | Homepage QA |
| `13-ssr-note.md` | SSR write-up |
| `14-code-quality.md` | Cleanup pass |
| `15-readme.md` | README |
| `16-git-deploy.md` | Git, GitHub, Vercel |
| `17-multipage-foundation.md` | Shared header/footer variants, cards, routes, data |
| `18-careers-page.md` | Careers page `/careers` |
| `19-project-page.md` | Project detail `/projects/[slug]` (two parts) |
| `20-developer-page.md` | Developer profile `/developers/[slug]` |
| `21-city-page.md` | City listing `/cities/[slug]` |
| `22-multipage-qa.md` | Multi-page QA, README update, deploy |

---

## Homepage done checklist (round 1)

- [ ] Header matches references: logo, Contact Us pill, over the hero
- [ ] Hero shows all 6 versions with a smooth crossfade; text side per slide
- [ ] Search widget matches: tabs, labels, icon, button, colors, radius
- [ ] Event popup matches when in scope
- [ ] Every other Figma section present, in order
- [ ] 1440 / 834 / 390 match; no horizontal scroll
- [ ] JavaScript only, `jsconfig.json` alias, content in `src/data`
- [ ] `"use client"` only where needed, with a reason
- [ ] `next/image`, `next/font`, metadata, reduced-motion support
- [ ] README, GitHub repo, live preview

---

## Risks

| Risk | Handle it |
|---|---|
| Reference JPGs contain baked text | Export clean photos from Figma. Never crop text out of the JPGs. |
| Hero photos have baked text in the references | Export the clean photos from Figma before building the slider. |
| Careers screenshot is low resolution | Confirm all copy, names, roles and values in Figma. |
| Mobile frames missing for some pages | Apply the project mobile frame rules; mark "to confirm". |
| `v3-1` vs `v3` look identical | Same photo, different right gradient. Pick final; note it in README. |
| No mobile export for some pages | Apply the mobile rules from the project page and homepage; mark "to confirm". |
| Running out of time | Homepage → careers → project detail → developer → city. A clean, correct page beats a rushed extra page. |
