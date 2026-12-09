# Roger That Roll Off — Astro + Tailwind

Static rebuild of the WordPress/Kadence site at https://rogerthatrolloff.com.
Every URL from the WordPress site is preserved (trailing slashes included), except two Customer of the Month posts moved out of Dumpster Tips; `public/_redirects` 301s those. `netlify/edge-functions/noindex-staging.ts` sends `X-Robots-Tag: noindex` on any `*.netlify.app` host.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # → dist/
```

## Stack

- **Astro 7.4** (static output), **Tailwind CSS 4** via `@tailwindcss/vite`, `@tailwindcss/typography` for blog/legal prose
- Requires **Node ≥ 22.23.4** (developed on Node 26 from Homebrew)
- Images go through `astro:assets` (responsive AVIF + WebP, lazy-loaded)
- Fonts self-hosted via Fontsource: **Inter Variable** (body) and **Barlow Condensed** 600/700/800 (display)
- `@astrojs/sitemap` → `/sitemap-index.xml`, written at build time only (thank-you pages excluded and `noindex`)

> `package.json` overrides `postcss-selector-parser` to `^6.1.5`: `@tailwindcss/typography` pins 6.0.10, which has a
> moderate advisory. Remove the override once the plugin updates its dependency. `npm audit` currently reports 0 vulnerabilities.

## Where things live

| Path | What |
| --- | --- |
| `src/data/site.ts` | Phone, email, address, nav, socials, footer areas, SurvCart config, form endpoint |
| `src/data/sizes.ts` | The three dumpster sizes (price, dimensions, tonnage, truckloads, “perfectly sized for”) and `extraFees` (from the Terms) — used everywhere |
| `src/data/areas.ts` | Service-area cards (name, blurb, photo) |
| `src/data/areas/*.json` | City & county pages — an ordered list of typed sections (`hero`, `sizes`, `partner`, `local`, `features`, `rich`, `reviews`, `gallery`, `more`, `nearby`, `faq`, `cta`) |
| `src/data/dumpsters/*.json` | 15/20/30-yard and residential/commercial/construction pages, same idea |
| `src/data/faqs.json` | FAQ list shared by `/faqs/` and `/dumpsters/` |
| `src/data/reviews.json` | Google reviews shown in the reviews strip (was the Trustindex widget) |
| `src/content/blog/*.md` | Blog posts (frontmatter: title, SEO title/description, date, category, hero image) |
| `src/content/legal/*.md` | Privacy Policy, Terms & Conditions |
| `src/assets/uploads/YYYY/MM/` | All images, mirroring `/wp-content/uploads/`; reference them by that key, e.g. `<Img src="2025/02/20-yard.jpg" … />` |
| `src/components/sections/` | Page sections: `PageHero`, `SizeCards`, `SizeFinder`, `Pricing`, `HowItWorks`, `IntroFeatures`, `Reviews`, `Partner`, `Gallery`, `RichPanel`, `AreaGrid`, `Faq`, `CtaBand`, `BlogTeasers` |
| `src/styles/global.css` | Design tokens (`@theme`) and shared classes: `.display-*`, `.eyebrow`, `.lead`, `.card`, `.rich`, `.check-list`, `.on-dark` |

**Town copy:** Dundalk, Essex & Middle River, Parkville, Perry Hall, Rosedale and Towson have drafted local copy (opener with neighborhoods, local section, `rich` delivery guide, four-question `faq`). Have Brady confirm the neighborhoods, alley placement and business claims before launch; the list is in the SEO audit doc.

To add a city: copy a JSON file in `src/data/areas/`, edit it, and add a card to `src/data/areas.ts`.
To add a post: drop a Markdown file in `src/content/blog/` with `category: customer-of-the-month` or `dumpster-tips`.

## Performance

Lighthouse (mobile and desktop) scores 97 to 100 for performance on every page tested, with layout shift at 0. What keeps it there:

- CSS is inlined into each page (`build.inlineStylesheets` in `astro.config.mjs`), so there's no render-blocking stylesheet.
- The three main font files are preloaded in `BaseLayout.astro`, and `global.css` defines size-matched fallback fonts (`Inter Fallback`, `Barlow Condensed Fallback`) so text doesn't jump when the web fonts arrive. If the fonts change, re-measure those overrides.
- The Google Map on `/contact/` (about 500 KB of script) loads only when the visitor scrolls near it.
- Hero images offer smaller sizes for phones.

## Integrations

- **Online ordering (SurvCart):** unchanged. Any element with class `booking-track` opens the booking widget; config is in `src/data/site.ts`.
- **Order and Quote buttons:** every landing page shows them early and often. `ActionStrip` (`src/components/sections/ActionStrip.astro`) is a compact Order / Quote / phone strip with the prices; it sits between long sections on size, project and town pages and on the service-areas hub. Size cards, the closing `CtaBand` and the blog sidebar each carry a quote button too.
- **Request a Quote:** native `<dialog id="request-a-quote">`. Any link to `#request-a-quote` opens it; add `data-quote-size="20"` (or `<Button action="quote" quoteSize={20}>`) to pre-select a size. The original 5-second auto-popup is **off**; pass `autoOpen` to `QuoteDialog` in `BaseLayout` to bring it back.
- **Forms:** WordPress handled these through Kadence/admin-ajax. Set `PUBLIC_FORM_ENDPOINT` (see `.env.example`) to any form backend. Forms POST `FormData` there and then go to `/thank-you-quote/`. Field names: `name, email, phone, size, zip, delivery_date, message, sms_consent, subject`, plus a `_gotcha` honeypot.
- **Map:** keyless Google Maps embed on `/contact/`; the WordPress block's API key isn't used.

## Content notes from the migration (please confirm)

- **Email:** the live site masks it as `co*****@**************ff.com`; set to `contact@rogerthatrolloff.com` in `src/data/site.ts`.
- **Pricing FAQ:** the `/dumpsters/` FAQ on the live site still showed old prices ($395 for 15 and 20 yd, $70 per 1,000 lb). The `/faqs/` page said “$140 for each ton over 1.5 tons” for all three sizes. Both pages now share one answer: $425 / $525 / $595, with $140 per ton over 1.5 / 2 / 3 tons (matching the city pages and size cards).
- Typos fixed: “Fill Our Our Form” → “Fill Out Our Form”, “Question Your Don’t See” → “Question You Don’t See”, “On It’s Way” → “On Its Way”.
- Essex card blurb on the live hub page read “…waterfront homes and Roger That Roll-Off.”; using the home page’s “…and suburban sprawl.”
- Rosedale’s partner eyebrow said “Parkville Customers”; now “Rosedale Customers”.
- Towson’s “More About Dundalk” card linked to the Baltimore page; nearby cards are now resolved by name.

## Design

The faithful clone of the WordPress design is kept at `../RtR-clone-baseline`. This build is a redesign on the same content and URLs:

- **Colour:** the original Kadence palette, set as tokens in `src/styles/global.css`:
  - navy `#2d3748` is the page background, with white text
  - orange `#f47511` is used for buttons, the nav bar, the footer and feature panels
  - indigo `#3f46bf` is used for alternate sections, cards and the quote dialog
  - sky `#0687d8` is the page-hero colour
  - ink `#1a202c` is used for dark bands (pricing, trust bar, footer bottom)
  - `#2c3187` is the scrolled header
  - blue `#3384e0` is the blog band
  - Contrast caveat: white on orange (about 2.9:1) and white on sky (about 3.9:1) are below WCAG AA for body text, as on the original site. To fix that, switch the `primary` variant in `Button.astro` to `text-ink`, or darken `--color-orange` / `--color-sky`.
- **Header:** one sticky bar with a Dumpsters mega-menu (sizes with prices + project types), phone and Order Online. Phones get a fixed bottom bar with Call / Quote / Order Online.
- **Headings:** every page shows its real H1 large; the old marketing line becomes the eyebrow or a lead line.
- **New sections:** size finder (projects from the size pages → recommended size), upfront pricing with every possible extra fee (from the Terms), how-it-works steps (from the FAQ), trust bar.
- **Removed:** the “Quick Navigation” tile grid (it repeated the nav) and the 5-second quote popup.
- **Quote form:** size picker, delivery ZIP and preferred date added; project details optional.

More content notes:

- 20 and 30 yard pages said “We’ll pick up the 15 yard dumpster” in the ordering steps; now the right size.
- “Customer of the Month: Mason Dixon Restoration” and “… Maryland Bay Construction” were filed under Dumpster Tips on the live site. Both now sit under Customer of the Month; the old `/roll-off-blog/dumpster-tips/…` URLs 301 via `public/_redirects`.

## SEO content and structured data

**Guides (EEAT).** The 15, 20 and 30 yard pages and the residential, commercial and construction pages carry long-form guides. The text lives in `src/data/dumpsters/*.json` as `article` and `faq` sections. Each page covers:

- **Price, answer first:** what the price includes and what extra charges exist.
- **Weight limits:** a material weight table, and how many squares of shingles fit in each size.
- **Size comparisons:** with real math, for example that the 30 yard costs $70 more than the 20 and includes an extra ton.
- **Delivery and placement:** access needs, driveway protection, and permits (Baltimore City right-of-way permits, apply through DOT).
- **Loading rules:** what can and can't go in, taken from the Terms.

The guides use only facts from the Terms, the FAQ and `src/data/sizes.ts`, plus these outside facts:
- the Baltimore City DOT right-of-way permit rules
- asphalt shingle weight of roughly 250 to 400 lb per square
- concrete at about 2 tons per cubic yard

If prices or fees change, update `sizes.ts` and the guide text together, plus the meta descriptions and town titles ("From $425"), which spell the prices out in `src/data/areas/*.json`, `src/data/dumpsters/*.json`, `src/pages/index.astro`, `src/pages/dumpsters/index.astro`, `src/pages/service-areas/index.astro`, `src/pages/faqs.astro`, `src/pages/about.astro` and `src/pages/contact.astro`.

**Brady Franz** is named on the About page and as the founder in the structured data. His bio is in `src/data/people.ts`; only add facts he has confirmed. The guides carry no "Reviewed by" line.

**Structured data** (`src/lib/schema.ts`) is one `@graph` per page:
- **Every page:** `LocalBusiness` with founder, opening hours, geo coordinates, map link, offer catalog and areas served, and `sameAs` links to Facebook, Instagram, the Google Business Profile and the BBB profile; `Person` (Brady Franz, with his LinkedIn as `sameAs`); `WebSite`; and the page itself as `WebPage`, `AboutPage`, `ContactPage`, `CollectionPage` or `ItemPage`.
- **Size pages:** `Product` with an `Offer` (price, InStock, `businessFunction` LeaseOut, 14 days) and dimensions.
- **Project-type, town and hub pages:** `Service` with an `AggregateOffer` ($425 to $595) and `areaServed`.
- **Blog posts:** `BlogPosting`.
- **Other nodes:** `BreadcrumbList` and `FAQPage`, wherever the page shows them.

Left out on purpose:
- **Star ratings (`aggregateRating`):** Google doesn't show stars for a business rating itself, and Google Maps reviews can't be marked up. The 5.0 Google rating is shown on the page instead, linked to the reviews on Google Maps.
- **Sitelinks SearchAction:** retired by Google.
- **Per-town LocalBusiness entities:** one real address only.

**Hours, rating and BBB** live in `src/data/site.ts` (`hours`, `geo`, `google`, `bbb`):
- Hours show in the footer and on `/contact/`, and feed `openingHoursSpecification`.
- The Google rating (5.0 from 118 reviews) shows in the utility bar, page heroes, home trust bar, reviews strip, footer and contact page. Update `google.count` from time to time, and refresh `src/data/reviews.json` from the Google Business Profile.
- The BBB rating is A+, but the business is **not BBB Accredited**, so the site says "A+ BBB rating" and never "accredited".

**Licensed and insured.** The wording lives in `site.licensedInsured`. It shows in the home trust bar, the footer, the About page and an FAQ. It isn't in the structured data: `hasCredential` needs a real licence name and number.

**Blog author.** Posts show no byline. In the structured data only, `BlogPosting.author` is Gary Thorn (`blogAuthor` in `src/data/people.ts`), a `Person` who `worksFor` Up The Brand.

**Reviews** aren't tagged by town, because the reviewer's town isn't known. Every town page shows the same Google reviews under "Reviews From Customers Across Greater Baltimore".

To add when known:
- Brady's bio (in `src/data/people.ts`)
- Licence numbers (these would allow `hasCredential` in the schema), chamber or trade memberships
- Payment methods
