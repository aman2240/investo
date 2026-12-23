# Prompt Pack — InvestoXpert (Next.js + JavaScript)

Run these prompts in order. One prompt per agent turn. Do not start the next prompt until the "Done when" test passes.

| # | File | What it builds |
|---|---|---|
| 01 | `01-figma-audit.md` | Inventory, design tokens, asset list from Figma |
| 02 | `02-scaffold.md` | Next.js JavaScript project and tooling |
| 03 | `03-tokens-ui.md` | Tokens, fonts, base UI components |
| 04 | `04-header-footer.md` | Header, mobile menu, footer |
| 05 | `05-hero-slider.md` | Hero with all versions and crossfade |
| 06 | `06-search-widget.md` | Search widget |
| 07 | `07-event-popup.md` | Property Expo popup |
| 08 | `08-intro-about-stats.md` | Intro strip, About, Stats |
| 09 | `09-cta-values.md` | CTA banners, Our Values |
| 10 | `10-journey-testimonials.md` | Journey steps, Testimonials |
| 11 | `11-highlights-offices-faq.md` | Highlights, Offices, FAQ, page order |
| 12 | `12-responsive-qa.md` | Responsive and pixel QA |
| 13 | `13-ssr-note.md` | SSR write-up |
| 14 | `14-code-quality.md` | Code quality pass |
| 15 | `15-readme.md` | README |
| 16 | `16-git-deploy.md` | Git, GitHub, Vercel |
| 17 | `17-multipage-foundation.md` | Shared header/footer variants, cards, filters, routes, data |
| 18 | `18-careers-page.md` | Careers page `/careers` |
| 19 | `19-project-page.md` | Project detail `/projects/[slug]` (Part A and Part B) |
| 20 | `20-developer-page.md` | Developer profile `/developers/[slug]` |
| 21 | `21-city-page.md` | City listing `/cities/[slug]` |
| 22 | `22-multipage-qa.md` | QA of new pages, README update, deploy |

## Rules that apply to every prompt

- Figma is the source of truth. If unsure, write `TBD` and ask. Do not guess values.
- JavaScript only: `.js` / `.jsx`. No `.ts`, no `.tsx`, no `tsc`.
- Server Components by default. Add `"use client"` only with a one-line reason.
- Reuse shared components. Do not copy files.
- Do not claim a fix unless you changed the code and checked it.
- One section at a time. Compare with the reference before moving on.

## Reference folders

- `design/hero/` — homepage hero (6 versions) and event popup
- `design/careers/culture-v1.webp` — careers page, full desktop
- `design/developer/` — project detail pages (desktop closed/open, mobile) and `developer-page-v1.txt` (text only)
- `design/city/city-page-update.txt` — city page (text only)

## Placeholders to fill before pasting

- `<font-name>` — font family read from Figma
- `<accent-hex>` — pink-red accent hex read from Figma
- `<repo-url>` — your GitHub repo URL
