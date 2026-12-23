# Prompt 21 — City Listing Page (`/cities/[slug]`)

**When:** after prompt 20. **Reference:** `design/city/city-page-update.webp` (full desktop page). Text copy in `city-page-update.txt`. Example: Noida (`noida`).

**Layout facts from the reference:**
- Header: white bar, logo left, black pill "Contact Us" right. Same as developer page.
- Hero: left text column (~45%): H1 "Find The Best Project In **Noida**" (city name pink); grey paragraph; right (~55%): city skyline photo fading into white on its left edge (gradient mask). No button, no search bar. No featured card in the hero; the featured project (Experion Saatori) is the small floating preview on the map.
- Main: 3 columns, same structure as the developer page: left filter card, results, sticky map.
- Results header row: left "**120** Projects in Noida" + subtext "Explore verified residential projects with the best prices and world-class amenities"; right "Sort by:" label + white select "Price: Low To High".
- Results: 4 horizontal project cards (same ProjectCard horizontal variant as developer page). Order in the reference: Eldeco 7 Peaks Residences, Experion Saatori Sector 151, Smart World Elie Saab Noida, M3M Jacob & Co Noida. Each: image (with heart), title, locality, pink price, meta (BHK, area, possession, project size), description, "View Details →".
- Filter card: same as developer page but the pink button says "Search properties". Fields: Location (Noida), Developers (All), Budget slider, Property Type tiles, BHK chips, Possession, More Filters, search button, Clear All.
- Map card: same map with pins; preview card shows Experion Saatori Sector 151: image, name, "Sector 151, Noida", pink "₹1.81 Cr*", two chips "2030-12-31" and "1658 - 2107 Sq Ft", grey "Open in Google Map", pink "View Details →".
- Pagination card: same as developer page (`‹ 1 2 3 4 … 10 ›`, "Show per page: 4 ▾", right side shows total projects).
- Pink-bordered card: "About Noida Real Estate Market" + paragraph + 4 columns: Strategic Location / Infrastructure / Investment Potential / Lifestyle & Amenities with texts.
- Two cards row: Real Estate Across India + Leading Real Estate Developers (same shared components as developer page, Noida selected/active in the city list).
- Black footer.

---

```
Build /cities/[slug] for noida from design/city/city-page-update.webp.
Server Component page: await params, notFound() for unknown slug,
generateMetadata. Data from src/data/cities.js and src/data/projects.js.

1. Header: shared Header variant "solid" (white bar, black Contact Us pill).
2. Hero:
   - Two columns: text left, skyline image right.
   - H1 "Find The Best Project In <accent>{city}</accent>" with the city name pink.
   - Paragraph: "<N>+ premium residential projects in <city>. Compare prices,
     amenities, locations & investment returns. Find your perfect home or the
     best investment opportunity." (N from data).
   - Skyline photo: export from Figma; CSS mask/gradient so the left edge fades
     to white. next/image with sizes; on mobile it sits under the text or is
     cropped per the Figma mobile frame (ask for it if missing).
3. Listing area — REUSE the listing component from prompt 20, do not duplicate.
   Props for this page: variant="city", projects (city projects),
   heading "<N> Projects in <city>", subtext, searchLabel "Search properties",
   sortOptions (Price Low to High default, Price High to Low, Newest - confirm
   in Figma), cities, developers.
   - Header row: heading + subtext left; "Sort by:" + select right.
   - FilterPanel fields exactly as the developer page; button label
     "Search properties".
   - Horizontal ProjectCard list, same fields as the reference:
     Eldeco 7 Peaks Residences | 3 & 4 BHK Apartments Greater Noida, Greater
     Noida Sector 1, Greater Noida West, ₹2.18 Cr to 3.41 Cr* onwards, 3,4 BHK,
     1370 sq. ft., Dec 2030 Possession, 2.5 Acers Project Size;
     Experion Saatori Sector 151 (Sector 151, Noida, ₹1.81 Cr* onwards, 3,4 BHK,
     2,560 sq. ft., Dec 2030, 1.5 Acers);
     Smart World Elie Saab Noida (Sector 98, Noida, ₹8.26 Cr* onwards, 3,4 BHK,
     2850-3810 sq. ft., Sep 2030, 0.5 Acers);
     M3M Jacob & Co Noida (Sector 97, Noida, ₹6.14 Cr* onwards, 3,4 BHK,
     1228-3463 sq. ft., Jul 2030, 1.5 Acers).
     Keep these exact values in mock data. The 4th card description in the
     reference repeats Smart World text (copy artifact): use a correct short
     description from Figma or mark TODO; do not invent.
   - Map column: sticky, same component as developer page. Default preview:
     Experion Saatori Sector 151 with the values above.
   - Pagination: same shared component, total from data.
4. Market card (pink border):
   - H2 "About <city> Real Estate Market" + paragraph.
   - 4 items with titles and texts: Strategic Location, Infrastructure,
     Investment Potential, Lifestyle & Amenities (store in city.marketPoints).
   - Desktop 4 columns, tablet 2, mobile 1.
5. Reuse RealEstateAcrossIndia and LeadingDevelopers cards (city page has
   Noida active in the city list). "View all →" pills.
6. Black footer + MobileContactBar.

RULES
- One listing implementation shared with the developer page; differences only
  via props.
- All values in data files. If the reference and data disagree, follow the
  reference and note it.
- Accessibility: same requirements as prompt 20 for chips, slider, sort, map
  preview, pagination and the mobile filter drawer.
- Compare with the reference at 1440 and list gaps fixed.
Report lint + build output.
```

## Done when

- `/cities/noida` matches the reference: hero, listing header with sort, filters, 4 cards, map preview, pagination, market card, city/developer cards, footer.
- The same listing component is used for developer and city pages.
- Filters, search, sort, pagination, per-page and Clear All work on mock data.
- Unknown slug returns 404. Lint and build pass.

## Next

Run `22-multipage-qa.md`.
