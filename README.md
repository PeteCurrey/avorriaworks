# Avorria

The Avorria website. Avorria builds and runs the technology stack for facilities
management and service businesses: the website, the client portal, the engineer
app, the back office, and the AI between them, under the client's brand.

The platform the site sells is Avorria Works.

## Stack

| | |
|---|---|
| Framework | Next.js 15 App Router, TypeScript, `src/` layout |
| Styling | Plain CSS and CSS Modules, no utility framework |
| Motion | GSAP with ScrollTrigger and SplitText, Lenis for scrolling |
| Data and forms | Supabase |
| Hosting | Vercel |
| Type | Work Sans 200 and 300, self hosted from `public/fonts` |

## Running it

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and fill it in. Without Supabase configured
the demo form returns 503 and logs the lost lead rather than failing quietly.

```bash
npm run build        # production build
npm run gate:weight  # no font weight above 300 anywhere
npm run gate:copy    # no stock words, no em dashes
```

## How it is laid out

```
src/app         routes, one folder per page, plus /api
src/components  site chrome, motion primitives, page parts
src/lib         all copy and all pricing, as data
public/media    the processed film and stills
public/fonts    Work Sans, self hosted
supabase        the schema
docs            the design package and the decisions behind it
```

Every string on the site lives in `src/lib`, not in components. Prices live in
`src/lib/pricing.ts` and nowhere else, so changing one is a single edit.

## House rules

- Work Sans 200 and 300 only. Never bold. `npm run gate:weight` enforces it.
- No em dashes and no stock marketing words. `npm run gate:copy` enforces it.
- No invented statistics, testimonials, client names or results. If it cannot
  be verified it does not go on the site.
- Scroll animation runs through ScrollTrigger, never IntersectionObserver.
- Cinematic imagery is real generated footage. It is never approximated in CSS.

## Still to do

- Provision Supabase and run `supabase/schema.sql`.
- Legal pages are drafts and need a solicitor plus the registered company details.
- Case studies are static in `src/lib/work.ts` and should come from Supabase.
