# FLUORONEX — website (Phases 2–3)

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4. Corporate site, product catalogue and RFQ front end for FLUORONEX, industrial PTFE & fluoropolymer products.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Structure

| Path | What |
|---|---|
| `src/content/company.ts` | **All company facts.** Every `TODO` must be replaced with confirmed info. Unset values are hidden, never faked. |
| `src/content/products.ts` | Typed catalogue: 5 categories, 46 products, slugs. `ptfe-rods` carries the full technical template (`detail`). |
| `src/content/industries.ts` | 17 industries served (list to be confirmed). |
| `src/app/page.tsx` | Homepage (hero + 10 numbered sections). |
| `src/app/products/` | `/products` (category filter + search) and `/products/[slug]` (template). |
| `src/app/api/rfq/route.ts` | **Stub** RFQ endpoint: validates and returns `FNX-YYYYMMDD-XXXX`. No DB, email or file storage yet. |
| `src/components/` | Header (sticky, condensing, mega menu, mobile menu), Footer, RfqForm, ProductCard/Tile, Gallery, Reveal, Counter… |
| `src/assets/renders/` | AI-generated product/application renders (webp) — see `MANIFEST.md`. |

## Design system
Tokens live in `src/app/globals.css` (`@theme`): navy `#0B1B33` family, steel greys, single accent red `#C8102E`.
Type: Inter Tight (display), Inter (text), IBM Plex Mono (labels/indices). Motion is CSS-only reveal/fade and respects `prefers-reduced-motion`.

## Content rules
- No invented certifications, addresses, emails, years, statistics, clients or testimonials.
- Animated numbers use only catalogue facts (families, product lines, industries).
- Technical values are labelled *typical — verify against grade datasheet*; dimension ranges are *indicative*.

## Next phases (not built)
RFQ persistence (Postgres), cloud file storage, acknowledgement + sales notification email, admin dashboard/CMS with roles and status pipeline, CSV export, GA4, technical library, About / Custom Engineering / QA / Global pages, i18n.
