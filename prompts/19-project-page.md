# Prompt 19 — Project Detail Page (`/projects/[slug]`)

**When:** after Prompt 18.
**References:** `design/developer/project-desktop-amenities-closed.webp`, `design/developer/project-desktop-amenities-open.webp`, `design/developer/project-mobile.webp`. Example project: Eldeco 7 Peaks Residences (slug `eldeco-7-peaks`).

This prompt has two parts. Run Part A, check it, then run Part B.

---

## Part A — Top half

```
Build the top half of the project detail page at src/app/projects/[slug]/page.jsx
(Server Component, awaits params, notFound() for unknown slug).
All content comes from the matching project in src/data/projects.js.
Make the page reusable for any project object; eldeco-7-peaks is the filled example.

FILES (src/components/project/)
- ProjectGallery.jsx   ("use client")
- EnquiryCard.jsx      ("use client")
- ProjectHeaderInfo.jsx, HighlightsStrip.jsx, QuickFacts.jsx, AboutProject.jsx,

SECTIONS

1. Header: existing Header variant "overlay". On mobile it shows the logo and
   hamburger (shared MobileMenu). Contact Us stays visible on desktop.

2. Top layout (desktop >= 1280): two columns.
   Left column (~70%):
   - Breadcrumb: "Projects / {city} / {project name}" with links to existing
     routes and "#" when missing.
   - ProjectGallery: large main image with rounded corners, left/right arrow
     buttons, a small photo-count chip, and a vertical column of 3-4
     thumbnails on the right top of the image. Tags at top-left: pink "RERA"
     badge and a second tag if shown. Clicking a thumbnail swaps the main image.
     Arrows wrap around. Keyboard: arrows work when the gallery has focus;
     buttons have aria-label. Only the first image has priority; the rest lazy.
     Use next/image fill + object-cover.
   - ProjectHeaderInfo (below the gallery): pink tag chips ("RERA Registered",
     "Trending" - from data), h1 project name, meta row (BHK count, area range,
     possession), price line "₹ 2.18 Cr* to 3.41 Cr*" (from data), and the
     locality/city links.
   Right column (~30%, sticky at desktop only): sidebar with
   - EnquiryCard: white card, title "We Are Here To Help You!", small subtext.
     Fields: Name, Mobile, Email, consent checkbox with tiny text (Terms).
     Pink full-width "Submit" button. Below: "For more details call:
     <phone>" and "or WhatsApp <number>" links (use site.js).
     Client-side only: required checks, email/mobile pattern, on submit show an
     inline "Thanks, our expert will call you." message and clear the form.
     NO network request. Labels are visible or sr-only; ids linked to labels;
     error text has aria-describedby. Honeypot is not needed.
   - QR card: "Scan & Get Project Brochure" + QR image + "Call us at <phone>".
     Use the Figma QR export; if none, render a placeholder box and note it.
   On mobile (<1024): stack gallery -> title block -> enquiry form -> QR card,
   following the order in project-mobile.webp. Sidebar is not sticky.
   On tablet: gallery full width, then title, form below (2 columns inside).

3. HighlightsStrip
   - Full-width dark banner: big number "50,000+" with label and small text
     ("Happy Customers" / "Sq. Ft. Delivered" - read from Figma), plus a
     second stat if shown.
   - Right: pink-tinted rounded box with "Possession by <date>" and 3 payment
     milestone blocks (e.g. 25% / 25% / 25%) with "View payment details" link.
     All values from data. On mobile stack dark banner then pink box.

4. QuickFacts
   - Row of 5 items: pink icon + label (e.g. travel time, acres, status).
     Read exact labels from Figma/data. Desktop 5 columns; mobile 2 columns.

5. AboutProject
   - H2 "About The Project", paragraph text (first ~3 lines visible), "Read
     more" toggle to show the rest. Use a small client toggle or
     <details>; if a toggle is used keep it local and aria-expanded.
   - Right: project image with rounded corners. Two columns; mobile stacks
     text then image.
   - If the paragraph fits, hide the toggle.

Verify with lint + build, check 1440 and 390 against the references, list gaps.
```

## Part B — Lower half

```
Add the rest of the project detail page sections. Same data source.

FILES (src/components/project/)
- FloorPlans.jsx ("use client" tabs), MasterPlan.jsx, Amenities.jsx ("use client" toggle),
  ConnectivityCard.jsx, NearbyPlaces.jsx, EmiCalculator.jsx ("use client"),
  AboutDeveloper.jsx, SameAreaSlider.jsx ("use client"), VideosSlider.jsx ("use client"),
  ProjectInsights.jsx
Use shared ContactBand, ConversationBand, QuestionsFaq and MobileContactBar.

SECTIONS (in order)

6. Plans: desktop two columns, ~55% / ~45%.
   - FloorPlans: H2 "Floor Plans", type tabs ("3 BHK", "4 BHK" - from data),
     active tab pink underline. Cards for each plan: plan image, type label,
     ("3 BHK", "Type A" etc.), carpet/super area, price if shown. Horizontal
     scroll row on mobile. Below right or under cards: pink button
     "Get Floor Plan" and secondary "Site Plan" (links "#").
     Tabs use role="tablist"/"tab"/"tabpanel" and arrow keys.
   - MasterPlan: H2 "Master Plan" + "Download" link, map image, legend list with
     colored dot/icon + label (from data), full-width pink button
     "Request Master Plan". On mobile it comes after floor plans.

7. Amenities — MUST match BOTH reference states:
   - H2 "Amenities" + category dropdown (default "All") on the left;
     right side pink text button switches "View all amenities" <-> "Show less".
   - Grid of amenity cards: pink icon tile + label. Desktop 6 columns,
     tablet 4, mobile 2 or 3 (follow mobile ref).
   - Closed state (project-desktop-amenities-closed.webp): first 12 items
     (2 rows of 6) + "View all amenities".
   - Open state (project-desktop-amenities-open.webp): all 24 items (4 rows
     of 6, 3x4 on tablet etc.) + "Show less".
   - Category dropdown filters the list (All, and the categories in data).
   - Use a client component with useState. Toggle button has aria-expanded
     and aria-controls pointing at the grid. No layout jump in width.
   - Mark the two states in your report with the reference files you compared.

8. Three-card row (desktop 3 columns, tablet 1 or 2, mobile stacked):
   - ConnectivityCard: H2 "Connectivity", map image with location pins (export
     from Figma), list/chips below with travel times (from data).
   - NearbyPlaces: H2 "Nearby Places", vertical list: category icon + name +
     distance (e.g. "30 mins"). Scrollable inside the card if the ref shows it.
   - EmiCalculator: dark card, H2 "Loan EMI Calculator". Inputs: Property Price
     (₹), Down Payment (₹ or %), Interest Rate (%), Loan Tenure (Years).
     Pink "Calculate" button. Result: "Monthly EMI ₹ X" formatted with
     Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).
     Formula: r = rate/12/100; n = years*12;
     EMI = P * r * (1+r)^n / ((1+r)^n - 1); P = price - down payment.
     Handle 0% rate (P/n) and empty/invalid inputs (show inline error, no NaN).
     Default values from data. No network. aria-live="polite" on the result.

9. AboutDeveloper
   - H2 "About The Developer", paragraph from the developer record, "Visit
     website" link (href from data or "#").
   - Right: large developer logo (ELDECO image export). Mobile stacks.
   - Add a link "View all projects by <developer>" -> /developers/[slug] if
     that page exists.

10. SameAreaSlider
    - H2 "Properties In The Same Area". Horizontal scroll-snap row of compact
      ProjectCard items (tag, image, name, locality, price, area). Left/right
      arrow buttons (disabled at the ends) and dot indicators under the track,
      as in the reference. Hide scrollbar. Works with touch and keyboard.
      Desktop shows ~4 cards, tablet 2, mobile 1.2.
    - Cards link to /projects/[slug].

11. VideosSlider
    - H2 "Videos". Same slider pattern with video thumbnails and a white play
      button overlay with aria-label. Clicking opens a dialog player ONLY if
      Figma shows a player; otherwise the button is disabled-free visual with
      no navigation. Say which you chose.

12. ProjectInsights
    - H2 "Project Insights". 2 article cards side by side: image, small
      category/date meta, title, short excerpt, pink "Read More" link.
      Data from project.insights or a shared insights array. href "#".
      Mobile: stacked.

13. ContactBand (shared): "Your Dream Home Is Just One Connection Away" +
    subtext + "Connect With Us Today" button + family image.

14. ConversationBand (shared): dark; eyebrow "InvestoXpert Real Estate
    Experts", H2 "Every Great Investment Starts With A Conversation", subtext,
    two buttons (pink "Talk to a Property Expert", grey "Get a Free Property
    Consultation" - labels from Figma), right photo.

15. QuestionsFaq (shared): "Still have questions?" card with accordion of
    the project FAQ items (4-5 from Figma/data). Works with keyboard.

16. Footer (shared) + MobileContactBar (sticky bottom "Contact Us", mobile).

RULES
- All numbers, labels, plans, amenities, nearby places and FAQ in
  src/data/projects.js (eldeco-7-peaks). No invented values: missing items
  marked TODO and reported.
- Every slider and toggle: mouse, touch, keyboard. Reduced-motion friendly
  (use scroll-behavior auto under prefers-reduced-motion).
- Compare with project-desktop-amenities-closed.webp,
  project-desktop-amenities-open.webp and project-mobile.webp. List gaps fixed.
Report lint + build output.
```

## Done when

- `/projects/eldeco-7-peaks` shows all sections in reference order.
- Amenities closed and open states match both desktop references.
- EMI calculator gives the correct monthly value and handles bad input.
- Sliders, tabs, gallery and FAQ work with keyboard and touch.
- The mobile page follows `project-mobile.webp` order, with the sticky bar not covering the footer.
- Unknown project slug returns 404.
- `npm run lint` and `npm run build` pass.

## Next

Run `20-developer-page.md` and `21-city-page.md`.
