# Prompt 20 — Developer Profile Page (`/developers/[slug]`)

**When:** after prompt 19. **Reference:** `design/developer/developer-page-v1.webp` (full desktop page). Example: ACE Group India (`ace-group-india`). Text copy also in `developer-page-v1.txt`.

**Layout facts from the reference:**
- Light grey page background. Content in white rounded cards with a thin light border.
- Header: white bar, logo left, **black pill** "Contact Us" (white text) on the right. This is the solid header variant.
- Hero card: left large developer logo (ACE, about 240 wide); right: H2 "About **ACE Group** India" (pink for the name) + grey paragraph + two pink-outline chips "Established in 2010", "RERA Registered" with icons.
- Main: 3 columns — left filter card (~15%), results column (~48%), sticky map card (~32%).
- Filter card, top to bottom: Location (pin icon, "Noida", chevron, pink "Change location" link); Developers ("All", chevron, pink "Change developers"); BUDGET + "₹ 50 L – ₹2.5 Cr" + pink dual-thumb slider + "₹0L" / "₹100cr+"; PROPERTY TYPE 3×2 icon tiles: All (selected, pink border/tint), Apartment, Villa, Studio, Plot, Penthouse; BHK chips: Any (selected), 1, 2, 3, 4+; POSSESSION select with calendar icon "Any Time"; "More Filters" row with icon, chevron and pink count badge "2"; pink filled "Search developer" button; white outlined "Clear All" button.
- Results: "**12** results for "ACE Group India"" (number pink), small grey subtext. 4 **horizontal** cards stacked with ~14px gap: image left about 190×110 rounded with heart icon top-right; right: bold title, pin + locality, pink bold price + tiny "onwards", meta row (BHK, area sq.ft., possession month/year + label, project size + label), 1-line grey description, pink "View Details →" bottom-right.
- Right: sticky map image with pink pins; floating white preview card over it (image, name, location, pink price, possession date chip + area chip, grey "Open in Google Map" button, pink "View Details →" button).
- Pagination card under results: `‹ 1 2 3 4 … 10 ›` (active page pink filled), "Show per page: 4 ▾", right pink filled pill "12 Projects Found".
- Pink-bordered card "Discover Leading Real Estate Developers in India" + paragraph + 4 columns separated by vertical lines: Trusted Developers, Prime Locations, Smart Investment, Quality & Lifestyle.
- Two cards side by side: "Real Estate Across India" and "Leading Real Estate Developers". Each: pink icon tile + title + subtext; a 2-column × 2 list block (names listed twice) with pin/logo + name + pink chevron; centered pink "View all →" pill at the bottom. City list: Noida, Greater Noida, Gurgaon, Delhi, Faridabad, Ghaziabad. Developer list: DLF, Godrej properties, Prestige Group, Sobha Realty, Mahindra Lifespaces, Lodha Group.
- Footer: black background. Left: white logo + grey description. Columns: "Contact Us" (address, CALL US: 9880083870, MAIL US: info@investoxpert.com), "Contact Us" (Home, Careers, About Us, Contact Us), "Resources" (Privacy Policy, Blog). Link text light grey.

---

```
Build /developers/[slug] for ace-group-india from design/developer/developer-page-v1.webp.
Server Component page: await params, notFound() for unknown slug, generateMetadata.
Data from src/data/developers.js and src/data/projects.js. JavaScript only (.jsx).

1. Header
   - Shared Header variant "solid": white bar, logo left, black pill "Contact Us"
     right. Full nav links only if Figma shows them.
   - Add a dark footer variant to the shared Footer for inner pages: black bg,
     white logo, grey description, columns "Contact Us" (address / CALL US /
     MAIL US), "Contact Us" (Home, Careers, About Us, Contact Us), "Resources"
     (Privacy Policy, Blog). Homepage keeps its own footer if it differs.

2. Developer hero card
   - White rounded card with thin border. Two columns.
   - Left: developer logo (export from Figma, about 240px wide).
   - Right: h1 "About <accent>ACE Group</accent> India" - the name is pink.
     Paragraph from the reference (trimmed copy in data).
     Two pink-outline chips with icons: "Established in 2010", "RERA Registered".
   - Mobile: logo on top, heading, paragraph, chips 2 per row.

3. Listing area (3 columns on desktop: filter ~15%, results ~48%, map ~32%)
   - Left FilterPanel (shared, "use client", sticky top-6): Location, Developers,
     Budget slider, Property Type tiles (icon + label, single select), BHK chips,
     Possession select, More Filters (expands extra fields, count badge on the
     button), search button ("Search developer" on this page, "Search properties"
     on city page), Clear All. All fields are in data; controls update the
     listing client-side on mock data.
   - Results column:
     heading "<N> results for "<Developer name>"" with the number in pink.
     Subtext "Explore verified residential projects with the best prices and
     world-class amenities".
     Project list cards (horizontal variant of ProjectCard): image, heart
     button (toggle fill; aria-pressed), title, pin + locality, pink price +
     "onwards", meta items (BHK, area, possession, project size), description
     snippet (1 line, truncate), "View Details →" link to /projects/[slug].
   - Map column (sticky): map image with pins; floating preview card of the
     hovered/selected project (default first). Clicking a card or pin updates it.
     Preview: image, name, locality, pink price, chips, "Open in Google Map"
     (link "#" or maps search URL from data), pink "View Details →".
     Hide the map column below lg; on mobile the preview is not shown.
   - Pagination card: prev/next, numbered pages with ellipsis, active page pink
     filled; "Show per page: 4 ▾"; right pill "<N> Projects Found".

4. Discovery card (pink border, radius ~16px)
   - H2 "Discover Leading Real Estate Developers in India" + paragraph from
     the reference.
   - 4 columns with vertical divider lines: Trusted Developers, Prime Locations,
     Smart Investment, Quality & Lifestyle + their short texts.
   - Tablet 2x2, mobile stacked.

5. Two cards row (50/50): RealEstateAcrossIndia + LeadingDevelopers (shared)
   - Card header: pink icon tile, title, small grey subtext.
   - Body: block with 2 columns listing items (pin/logo + name + pink chevron);
     the reference repeats the list twice; implement as one list rendered in
     2 columns, or 2 blocks if the Figma really has 2. Confirm.
   - Centered pink "View all →" pill at the bottom.
   - City items link to /cities/[slug]; developer items link to /developers/[slug].

6. Black footer (shared) + MobileContactBar.

RULES
- No network. Filter, sort, search, pagination and per-page run in the browser
  on data/projects.js filtered to this developer.
- Use 12 mock projects for the developer if the list needs 10 pages; mark the
  invented entries clearly in data comments.
- Accessibility: chips use aria-pressed; slider has aria-label + aria-valuetext;
  heart button has aria-label; mobile filter drawer traps focus and closes on Esc.
- Compare with the reference at 1440 and list the gaps you fixed.
Report lint + build output.
```

## Done when

- `/developers/ace-group-india` matches the reference sections and order.
- Filters, search, pagination, per-page and Clear All work; mobile filters open in a drawer.
- Map preview updates when a result is selected.
- Cards link to `/projects/[slug]`, city items to `/cities/[slug]`, developer items to `/developers/[slug]`.
- Unknown slug returns 404. Lint and build pass.

## Next

Run `21-city-page.md`.
