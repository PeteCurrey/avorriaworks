# Avorria: Design Package

**Client:** Avorria (own site)
**Project:** avorria.com, pivoted to facilities management and service businesses
**Date:** 2026-12-17
**Version:** 1.0 (awaiting approval)

**Design system in use:** the Avorria house system, `avorria-final-direction.md` Part A, unchanged. Accent: electric blue `#5B8CFF`.

**Approved reference:** none supplied for the FM pivot. Part B of the final direction describes the previous avorria.com (the watch movement, agency positioning). This package supersedes Part B and keeps Part A in full. Every deviation is listed below.

### Deviations from Part B, with reasons

| Deviation | Reason |
|---|---|
| The premise changes from the watch movement to the unbroken line | Part B sold a generalist agency. This site sells a platform to one industry. The metaphor has to be native to that industry. |
| The conversion action changes from a discovery call to a platform demo | Software buyers in this market evaluate by seeing the job board and the engineer app. A demo qualifies harder and is where the website and AI upsell happens. |
| The home hero reuses existing Avorria footage, regraded, instead of a new chained journey | Higgsfield holds 4 credits, under one 5-second shot. Approved by Pete on 2026-12-17: use existing assets now, generate finals when credits are added. This is a known, time-boxed deviation from law zero's preference for purpose-shot footage, not a placeholder: the footage is real, finished Avorria film, and its content is on-premise. |
| `/audit` becomes `/demo` plus the Stack Map tool on the homepage | The audit tool suited a web agency. The equivalent for this audience is a read on the systems they already run. |
| The sitemap drops the Lobby from phase one | No articles are written. The rule is no empty pages. It returns when there is real content. |

---

## 1. The premise

A facilities management or service business runs on one line of work: a call comes in, a job is raised, an engineer is sent, an asset is fixed, a certificate is filed, an invoice goes out, and the client sees all of it. Every vendor in this market owns one slice of that line and hands the rest to someone else. The website comes from a marketing firm, the job system from a software vendor, the engineer app from the same vendor but built last, and the client sees almost none of it. The line breaks four times before the work is done.

Avorria builds the whole line as one system, under the client's own brand. That is the single idea the site teaches: **the unbroken line, from the call to the certificate.**

**The one conversion action:** book a platform demo.
**The secondary path:** the Stack Map, a free read on what the visitor runs today.

---

## 2. Tokens

House Nocturne tokens, unchanged. Accent is electric blue.

```css
:root{
  --av-abyss:#060A14; --av-canvas:#0A1020; --av-panel:#111A2E; --av-raised:#17223A;
  --av-line:rgba(169,178,195,.14); --av-line-strong:rgba(169,178,195,.32);
  --av-ivory:#F2EEE6; --av-mist:#A9B2C3; --av-graphite:#7C869A;
  --av-accent:#5B8CFF;
  --av-accent-soft:color-mix(in oklab, var(--av-accent) 22%, transparent);
  --av-scrim-rgb:6,10,20;
}
```

Measured contrast, from the final direction's own measurements, to be re-verified in the build against the graded footage:

| Role | On canvas | On panel | Verdict |
|---|---|---|---|
| ivory | 16.4:1 | 14.1:1 | passes everywhere |
| mist | 8.9:1 | 7.6:1 | passes body |
| graphite | 5.2:1 | 4.7:1 | body on canvas and panel, large text only on raised |
| accent | 6.0:1 | 5.1:1 | passes body, used only for CTA, focus and two emphasis moments |

Electric green is not used on this site.

---

## 3. Type

Work Sans, weights 200 and 300 only, via `next/font/google`, exposed as `--font-work`. The scale is Part A3 unchanged. `strong, b, th { font-weight: 300 }` is in the reset. British English throughout.

---

## 4. Sitemap and page plan

Phase one is nine content routes plus two legal. Every one has full copy written in this package. Nothing is scaffolded empty.

| Route | Purpose | Cinematic moment | Sections in order | Data source |
|---|---|---|---|---|
| `/` | Teach the unbroken line, drive the demo | Chained scroll film, regraded journey footage | Hero film, The usual arrangement, The four surfaces, The AI suite, Stack Map, Selected work, How we work, Closing CTA | static + Supabase (form, Stack Map submissions) |
| `/platform` | The CAFM in depth | Pinned still sequence, estate hub frames | Opener, the four surfaces in detail, what runs underneath, white labelling, migration, FAQ, CTA | static |
| `/ai` | The six agents | Pinned still, hub frame | Opener, six agents with equal treatment, how they are governed, FAQ, CTA | static |
| `/websites` | The web and growth offer | Still set, device scenes | Opener, what we build, how it connects to the platform, growth, FAQ, CTA | static |
| `/sectors/facilities-management` | FM buyers | Still, estate frame | Opener, what FM runs on, what changes, proof, CTA | static |
| `/sectors/service-and-trades` | Smaller service businesses | Still, van and street frame | Opener, the small operator case, AI first, what changes, CTA | static |
| `/work` | Real proof | Still grid, device scenes | Opener, four case tiles, CTA | Supabase `case_studies` |
| `/work/[slug]` | Case detail, three of them | Full bleed opener | Opener, the situation, what we built, what it does now, next case | Supabase `case_studies` |
| `/about` | Who runs it | Studio stills | Opener, how we work with you, London and Chicago, CTA | static |
| `/demo` | The conversion | Resting frame, dimmed | Opener, what the demo covers, the form, what happens next | Supabase `demo_requests` |
| `/privacy`, `/terms` | Legal | none | prose | static |

---

## 5. Storyboard: the home scroll film

**Source:** `journey.mp4` from the Avorria Full Motion Stack repo, 41.4s, 1280x720, 24fps, regraded. The usable arc is **18.0s to 25.0s**, found by scanning the film frame by frame. Before 18.0s the source holds a magenta cast the grade cannot fully neutralise. After 25.0s the camera rises off the estate onto a bare tower. Inside that window the mist clears, a mixed estate resolves, and routes of light trace between every building.

**The grade (chain E), proven on frames at 4s, 8s, 12s, 16s, 24s, 28s, 32s and 36s:**

```
hue=h=18:s=0.95,
colorbalance=rs=-0.20:bs=0.24:rm=-0.26:bm=0.26:rh=-0.32:bh=0.30,
eq=saturation=0.85:contrast=1.10:brightness=-0.05
```

It takes the source from warm rose to midnight blue, keeps warm practical window light as ivory highlights, and turns the magenta route lines pale blue. Reference frame is `review/grade-reference.jpg`. Contact sheet is `review/journey-contact-sheet.jpg`.

| Chapter | Source range | World and subject | Camera | Ends on |
|---|---|---|---|---|
| 1 | 18.0 to 20.0s | Mist clearing over a mixed estate at dusk, one line of light running ahead | Forward travel, descending | Mid motion, the estate resolving |
| 2 | 20.0 to 22.5s | The estate reads: lit office tower, industrial units with roller doors, vans at the loading bays | Continuing descent, slowing | Mid motion, routes lit between buildings |
| 3 | 22.5 to 25.0s | The estate held, routes tracing between every building, wet tarmac, vans moving | Slow settle, almost static | **At rest.** Tower centre, industrial units left and right, vans at the bays, city and river beyond. |

**Generation route:** none. Existing footage, regraded and cut. When credits are added, chapter 3's resting frame is the first thing to re-shoot properly at 1080p, because it carries the H1.

**Text placement, measured not guessed.** Mean luminance of the resting frame, by region, on a 0 to 255 scale:

| Region | YAVG | YMAX |
|---|---|---|
| Left third, lower half | **18.7** | 225 |
| Lower left | 23.5 | 233 |
| Lower right | 31.2 | 229 |
| Upper left | 54.4 | 234 |
| Upper band, full width | 81.5 | 231 |

The left third, lower half is four times darker than the top band. Every text band sits there, left aligned, roughly 4 to 45 percent of the width and 42 to 89 percent of the height. The action lane, the tower and the loading bays, stays clear to the right. The scattered YMAX values are point lights, street lamps and windows, which the per band scrim covers.

---

## 6. The band map

Pinned height **800vh** for a 7-second film, which is more scroll distance per second of footage than the 400vh per 6s guideline and gives each beat a longer plateau. Starting points, to be validated by the flick test and moved if it fails.

| Band | Range | Footage moment | Copy, verbatim | Entrance |
|---|---|---|---|---|
| 1 | 0.00 to 0.22 | Mist, one line running ahead | "Ten past six on a Tuesday. A tenant reports no heating." | Masked line rise, opens assembled on the load ramp |
| 2 | 0.26 to 0.48 | The estate arrives, units and vans resolve | "By half past, the job is raised, priced and routed." | Masked line rise |
| 3 | 0.52 to 0.72 | Routes light between the buildings | "The engineer is on site before eight. Everyone can see it happen." | Precision snap, characters sliding into place in reading order, echoing the routes locking in |
| 4 | 0.78 to 1.00 | The estate at rest | H1: "One line, from the call to the certificate." Lead: "Avorria builds and runs the whole technology stack for facilities management and service businesses. Your website, your client portal, your engineer app, your back office, and the AI between them. One system, under your brand." CTA: "Book a platform demo" / secondary "See what you run today" | Staged settle: headline words rise in order, then the lead on `--ks`, then the CTA row on `--kb` |

Band 4 skips the ease-out. Band 1 skips the ease-in.

Scrim peak alpha: 0.62 on bands 1 to 3, 0.68 on band 4, raised and re-audited if the worst-frame audit fails 4.5:1.

---

## 7. Mobile and reduced motion

**Mobile route: a real scrub.** The 9:16 cover crop was tested rather than assumed. With the crop offset 90px right of centre, the tower, the loading bay, a moving van and the route line all survive, and the encode is **2.2MB**, well inside the 6MB budget. So mobile gets the film, not an apology.

The designed still sequence stays as the fallback if the crop fails on a real phone: frames at 19.0s, 22.0s and 24.5s are already processed as `hero-m1`, `hero-m2` and `hero-m3`.

**Reduced motion:** the composed final state. The frame at 24.5s as a `next/image` with `priority`, the H1, lead and both CTAs visible, no media request.

**Static copy for both:** identical to band 4 above.

---

## 8. Section outline

### `/` Home

#### Section 2: The usual arrangement

- Kicker: `THE USUAL ARRANGEMENT`
- H2: "Most service businesses run on four systems that have never met."
- Lead: "It is nobody's fault. It is how the market sells."
- Four items, equal treatment, each a panel card with a still:

| Item | Copy |
|---|---|
| The website | "Built by a marketing firm who moved on. It generates enquiries that arrive as email and get typed in again by hand." |
| The job system | "Bought from a software vendor. It holds the work, and it holds it tightly. Getting your own data back out is a project." |
| The engineer app | "Built last, by the same vendor. Your engineers will tell you what they think of it, and they are usually right." |
| Everything else | "Spreadsheets, a shared mailbox, a WhatsApp group, and one person who knows where things are." |

- Closing line, ivory against mist: "Four systems, four logins, four suppliers, and one line of work broken into four pieces."
- Living element: a hairline that draws between the four cards and stops short of joining them.

#### Section 3: The four surfaces

- Kicker: `AVORRIA WORKS`
- H2: "One platform. Four surfaces. Your brand on all of them."
- Lead: "Avorria Works is our own operations platform for facilities management and service businesses. It is multi tenant, so each client runs on their own instance, with their own branding, their own data and their own domain."
- Four items, equal treatment:

| Surface | Heading | Body |
|---|---|---|
| The Front | "Your website" | "The public site, the service pages and the log a job form. An enquiry becomes a job in the same system, without anyone retyping it." |
| The Desk | "Your office" | "Jobs, scheduling, quotes, purchase orders, invoicing and reporting. The board pack builds itself from the work that actually happened." |
| The Field | "Your engineers" | "The app your engineers use on site. Works without signal, syncs when it gets one, and asks for the fewest taps we can get away with." |
| The Client View | "Your customers" | "Your client logs in and sees their sites, their jobs, their assets and their certificates. No phone call needed to find out where things are." |

- Closing line: "One data spine underneath. One login per person. One supplier to call."
- CTA: "See the platform" to `/platform`
- Living element: a slow pulse travelling the hairline that connects the four surfaces, 6s cycle, negative delay.

#### Section 4: The AI suite

- Kicker: `AGENTS`
- H2: "Six agents that do the work nobody has time for."
- Lead: "Each one is scoped in writing, logged in your portal, and hands over to a person when it should. They run inside the platform, on your own data."
- Six items, equal treatment:

| Agent | Body |
|---|---|
| AI Reception | "Answers the phone and the chat, day or night. Takes the fault, finds the site, raises the job and books the visit. Out of hours stops being a voicemail box." |
| AI Dispatch | "Reads the fault, picks the trade, checks the contract and routes the nearest engineer against the SLA you actually signed." |
| AI Compliance | "Reads certificates as they arrive, files them against the asset, and tells you what expires before it expires." |
| Talk to Quote | "Your engineer describes the job out loud on site. A priced quote is drafted before they are back in the van." |
| Quote and Invoice Chase | "Chases the quotes nobody answered and the invoices nobody paid, politely, on a schedule, and stops the moment someone replies." |
| Field Intelligence | "Watches the estate rather than the job. Repeat failures, ageing assets, spend running ahead of replacement cost, and the sites that are quietly costing you money." |

- Honesty line, required by the truth gate: "Where an agent is not certain, it says so and asks a person. Nothing it drafts goes out without someone approving it."
- CTA: "See the agents" to `/ai`

#### Section 5: The Stack Map, the interactive moment

- Kicker: `FREE, NO SIGN UP`
- H2: "Draw what you run today."
- Lead: "Pick the systems you use. We will draw your estate as it is, then draw it as one line. It takes about thirty seconds and we do not ask for your email to show you the result."
- Inputs: current job system (none / spreadsheets and paper / Joblogic / Simpro / BigChange / Commusoft / other), who built the website (an agency / in house / the job system vendor / we do not have one), does your client log in (yes / no), do engineers use an app (yes / no / they use paper), team size (1 to 5 / 6 to 20 / 21 to 100 / 100 plus).
- Output: an SVG drawn from their own answers. Their systems as separate nodes with broken links between them, each break labelled with where the work is retyped or lost. Then the same nodes redrawn on one line. It is a diagram of their input, computed deterministically, with no score and no invented numbers.
- Honest failure: if they pick a combination we cannot map, it says so and offers the demo instead.
- Reduced motion: both states drawn instantly, no draw animation.
- Submission to Supabase `stack_maps` happens only if they choose to send it, and the result shows either way.

#### Section 6: Selected work

- Kicker: `SELECTED WORK`
- H2: "Three builds, all of them real."
- Lead: "Each of these is an Avorria build. Named clients appear here only where the client has agreed. No results are claimed that we cannot show you in the demo."
- Three tiles, from the proof inventory in section 9.

#### Section 7: How we work

- Kicker: `HOW WE WORK`
- H2: "We do not hand over and leave."
- Four stages, equal treatment:

| Stage | Heading | Body |
|---|---|---|
| Week 1 | "We sit with your team" | "We spend two sessions watching how the work actually moves, not how the process document says it moves. You get a written map of your estate and a phased plan." |
| Month 1 | "The first surface goes live" | "Usually the website and the log a job route, or the first agent. Live, measured, and in front of real customers from day one." |
| Quarter 1 | "The line joins up" | "The Desk, the Field and the Client View come online against one data spine. Your old system is migrated, not abandoned mid air." |
| Ongoing | "We run it" | "Hosting, monitoring, releases every week, and a thirty minute call every week. New work goes on the same spine, so each piece is faster than the last." |

#### Section 8: Closing CTA

- Backdrop: the resting frame, dimmed to 0.35.
- H2: "See it running before you decide anything."
- Body: "A demo is forty five minutes. We show you the job board, the engineer app on a real phone, and the client view, using data that looks like yours. If it is not right for you, we will say so."
- CTA: "Book a platform demo"

#### Footer

Abyss floor. Closing line at display weight: "Built to run, not to hand over." Four columns: Platform, AI, Company, Legal. Legal row with company details and the year. No social icons in accent colour.

### The FAQ, on `/platform`, `/ai` and `/websites`

Written from the research. Real objections, answered plainly.

| Question | Answer |
|---|---|
| "We already pay for Joblogic or Simpro. Why change?" | "Often you should not, yet. If your job system works and the problem is everything around it, we will build the website, the client view and the agents against what you already run, and say so in the first session." |
| "What happens to our data if we leave?" | "You get it out. Full export of every table and every document, in a format you can read, whenever you ask. It is in the contract because it is the thing this market gets wrong most often." |
| "Our engineers hate the app we have now." | "So do most engineers we meet. The Field app is the surface we test hardest, on real phones, in buildings with no signal. It works offline and syncs when it can." |
| "How long until it is live?" | "The first surface in about a month. The full line in a quarter, for most businesses. We will give you a date in week one and we will tell you early if it slips." |
| "Is it really our brand?" | "Yes. Your domain, your logo, your colours, your login screen. Your customers never see our name unless you want them to." |
| "What does it cost?" | "There is a build and there is a monthly. The monthly covers hosting, support, releases and the agents you run. We price it in the first session once we know the size of the estate, and we put it in writing before any work starts." |
| "Who owns the code?" | "You own your data and your content outright. The platform is licensed to you for as long as you run with us, which is how any multi tenant product works. If you need owned code, we will quote that separately and tell you what it costs to run." |

### The form, `/demo`

- Fields, all with visible labels: Name, Work email, Company, Role, Phone (optional), What do you run today? (select, same list as the Stack Map), Roughly how many engineers? (select), What is the main thing that is not working? (textarea).
- Button: "Request a demo"
- Validation: "We need a work email so we can send the invite." / "Tell us your company name so we can prepare."
- Success state: "Booked in. We will email you within one working day from a person, not an autoresponder. If it is urgent, call the number in the footer."
- Destination: Supabase `demo_requests`, server side insert through a route handler with the service role key. Notification to the address in `LEAD_DELIVERY_EMAIL` via Resend.
- Spam: a honeypot field plus a timestamp check. No CAPTCHA.

---

## 9. Proof inventory

Every item traces to a real Avorria build. Taken from `src/lib/work.ts` in the Full Motion Stack repo, which records these as real current builds.

| Item | What it is | Source | Approval status |
|---|---|---|---|
| EntireFM | CAFM platform for a 200 person facilities management business: jobs, assets, compliance, engineers in the field | Avorria build, existing repo and image `entirefm.jpg` | **Cleared to name, Pete, 2026-12-17** |
| Avorria Contractors USA | Health and safety, compliance and document control for contractors across the United States | Avorria's own platform | Avorria owned, no third party approval needed |
| Alkota UK | Corporate site and a parts, attachments and chemicals store for the UK distributor of an American pressure washer brand | Avorria build, image `alkota.jpg` | **Cleared to name, Pete, 2026-12-17** |

**No statistics appear anywhere on the site.** The research turned up widely quoted figures for missed calls and CAFM integration failure, but every one traces back to a vendor selling the remedy, and several cite each other. None of them pass the truth gate. Where a number would normally sit, the copy uses the buyer's own language instead.

**No testimonials appear in phase one.** There is no approved testimonial. The section does not exist until there is one.

Any case study whose client does not approve being named ships as an unnamed sector description, or does not ship.

---

## 10. Asset list and cost

| Asset | Route | Type | Source | Credits | Status |
|---|---|---|---|---|---|
| Hero scrub, 7s graded cut | `/` | Video, 6.3MB | `journey.mp4` 18.0 to 25.0s, graded, grain, `-g 8` | 0 | **Done** |
| Hero scrub, mobile 9:16 | `/` | Video, 2.2MB | same window, cover crop offset +90px | 0 | **Done** |
| Hero poster and resting frame | `/` | WebP | Source 24.5s | 0 | **Done** |
| Mobile still fallback, 3 frames | `/` | WebP | Source 19.0s, 22.0s, 24.5s | 0 | **Done** |
| Estate hub, radiating connections | `/platform` | WebP | Source 37.0s | 0 | **Done** |
| Estate approach | `/sectors/facilities-management` | WebP | Source 20.0s | 0 | **Done** |
| Vans and loading bays, cropped | `/sectors/service-and-trades` | WebP | Source 23.5s, right crop | 0 | **Done** |
| City and data curve | `/ai` | WebP | Source 31.0s | 0 | **Done** |
| Estate wide | `/about`, `/websites` | WebP | Source 34.0s | 0 | **Done** |
| Device scenes for three case studies | `/work`, `/work/*` | WebP | Existing `entirefm.jpg`, `contractors.jpg`, `alkota.jpg` | 0 | Ready, regrade to be tested |
| OG images, one per route | all | WebP | Resting frames plus wordmark | 0 | Build step |

**Total credits for phase one: 0. All hero and section media is processed and sitting in `public/media`, 11MB in total.** The 4 remaining credits are held, not spent, because 4 buys nothing complete.

**The later shot list**, for when credits are added. Priced and preflighted at that point, not now:

1. The resting frame, properly shot at 1080p. It carries the H1 and it is the one frame every visitor sees.
2. An engineer on a roof plant deck at dawn, for `/sectors/facilities-management`.
3. An asset tag scanned in a riser, macro, for `/platform`.
4. A van at a loading bay before light, for `/sectors/service-and-trades`.
5. A chained 3 segment journey to replace the reused hero.

---

## 11. Vector and motion layer

- Fixed environment layer: a very slow particle drift over an abyss to canvas gradient, 90s cycle, paused off tab and off screen.
- Self drawing hairlines on every section boundary, scrubbed at 0.6.
- The connector motif: a hairline that runs between the four surfaces and the six agents, drawing as the section arrives. It is the premise as a line, used twice and nowhere else.
- The Stack Map draws its own paths with `stroke-dasharray`, scrubbed by the user's choices rather than by scroll.
- Everything honours reduced motion with final states and stopped drives.

---

## 12. Build and data list

**Supabase tables, RLS enabled on all:**

| Table | Purpose | Access |
|---|---|---|
| `demo_requests` | the form | insert server side only, service role |
| `stack_maps` | saved Stack Map results, only when the visitor sends one | insert server side only |
| `case_studies` | `/work` and `/work/[slug]` | anon select where `published = true` |

Env vars: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `RESEND_API_KEY`, `LEAD_DELIVERY_EMAIL`, `NEXT_PUBLIC_SITE_URL`.

**Routes:** all static except `/work` and `/work/[slug]`, which are statically generated from Supabase at build with revalidation.

**SEO:** per page metadata, `metadataBase` from `NEXT_PUBLIC_SITE_URL`, `sitemap.ts`, `robots.ts`. JSON-LD: Organization and WebSite on `/`, SoftwareApplication on `/platform`, Service on `/ai` and `/websites`, FAQPage where an FAQ exists.

**Engineering standard:** `scrub-pipeline.md` in full.

**Deploy:** Vercel, Avorria's team, domain to be confirmed. Preview first, then production.

---

## 13. Decisions

Settled on 2026-12-17, all four:

1. **The platform name is Avorria Works.** Approved. The four surfaces are the Front, the Desk, the Field and the Client View.
2. **Case studies.** EntireFM and Alkota UK are cleared to be named. Warrior Logistics is withdrawn and does not appear on the site. Avorria Contractors USA is Avorria owned and needs no third party approval.
3. **The domain is avorria.com.** One domain, one brand. No separate FM domain.
4. **Pricing goes on the page.** Pete's reasoning, recorded because it should shape the tone of the page: not knowing what something costs is the frustrating part of being a potential client. The pricing page is therefore written to answer rather than to qualify. Architecture in `docs/pricing-architecture.md`.

See `docs/competitive-review.md` for the market scan and the changes it forced.
