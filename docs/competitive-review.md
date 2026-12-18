# Competitive review and what it changed

Written 2026-12-17, after a market scan of the FM and field service platforms, cross
checked against a second opinion Pete commissioned. This file records what the scan
changed in the build and what it did not, so nobody relitigates it later.

---

## 1. The finding that matters most

**Our six agents are not novel. Two of them already ship.**

Simpro sells Pulse, an AI receptionist that qualifies inbound calls and prepares jobs,
and JustDo, which drafts jobs and quotes from emails, photographs and documents. Facilio
sells agentic AI for helpdesk, dispatch, invoice validation and compliance reporting.
BigChange ships AI assistance in the office workflow.

So AI Reception cannot be presented as something Avorria invented. If `/ai` opens by
announcing an AI receptionist, an FM director who has sat through a Simpro demo closes
the tab.

**What changes.** The `/ai` page argues from the join, not from the capability. Their AI
receptionist books a call and hands you a transcript. Ours raises the job in the same
system the engineer app reads from and the client portal shows, with the asset already
attached. The sentence to beat is not "we have an AI receptionist". It is "the call that
comes in at ten past six becomes the job the engineer opens at half past, with no one
retyping it."

## 2. The words our buyer checks for, that we were missing

**SFG20.** The UK standard library of maintenance schedules. CAFM Explorer leads with it
on the Government Digital Marketplace. An FM buyer uses it as a filter: a platform that
cannot speak SFG20 is not a serious CAFM. We do not say it anywhere.

Blocked on the platform. It goes on the site only once the CAFM genuinely supports
schedule libraries. Raised as a question for the platform build, not asserted here.

**Asset scanning, QR and barcode.** Trackplan and CAFM Explorer both lead with it. We
have an asset register but nothing about identifying an asset in the field by scanning
the tag on it. This is the hole that matters, because scanning is the moment the line
becomes literal: the engineer holds a phone to the plate on the plant and the history is
already there. It also solves the real problem that nobody can ever find the asset
record for the thing in front of them.

**What changes.** Scanning joins the Field as a named capability. It does not become a
fifth surface.

**Offline.** Trackplan lists offline capability explicitly. Plant rooms, risers,
basements and lift shafts have no signal, and an engineer app that dies in a basement is
the single most reliable complaint in this market. We already had the engineer app
ratings finding. Offline is the mechanism behind it.

**What changes.** The Field's promise says it works where the signal does not.

## 3. The AI trust argument, which is a sales asset

Permission controlled agents, with approval steps, audit logs and escalation rules, and
no autonomous decisions on anything safety critical.

This is not only correct practice. It answers the first objection an FM director raises,
which is some version of "what happens when it books the wrong thing on a fire door."
Stated plainly, with the audit trail as the proof, the objection becomes a reason to buy.
Compliance bound buyers want the log more than they want the autonomy.

**What changes.** `/ai` gets a named section on what the agents are not allowed to do.
Every agent card states its approval step.

## 4. The commercial model

The modular shape is right and now matters, because pricing is going on the page. Core
platform as recurring, client portal as an add on, engineer workspace per seat, website
as setup plus monthly, agents as setup plus subscription or usage, integrations and
migration as one off work.

The argument underneath it is the real case for this pivot: a client who buys the
platform, then adds the portal, then adds AI reception, is worth many times a website
client you never see again. That belongs in `/about`.

Architecture in `docs/pricing-architecture.md`.

## 5. Market tiering, which confirms what we built

FM providers and maintenance contractors first. Specialist technical trades, meaning
HVAC, electrical, mechanical, plumbing, fire and security, adjacent. Multi site service
operators later. Our two sector pages already split exactly on that line, with FM
carrying the primary weight.

No change, but it is worth knowing the split was not arbitrary.

---

## What we are not taking

**The visual direction.** The second opinion proposed white and off white backgrounds,
#0052FF and an orange highlight. That is the older Avorria palette. The current house
system is Nocturne: dark throughout, electric blue at #5B8CFF, no light sections. The
skill governs, the current palette is more distinctive, and the hero film only works in
the dark. Rejected.

**The headline.** "Run your entire service operation from one connected platform." Put
that beside Simpro's own homepage and you cannot tell which company wrote it. It is a
software vendor's sentence, and the brief was explicit that Avorria is not a marketing
company selling a CAFM system. Ours makes a claim about the client's business rather
than about our feature list, so it survives. Rejected.

**Thirty routes.** A page each for CAFM, asset management, maintenance management, client
portal, engineer workspace, asset scanning, client websites, and five AI pages, and four
solutions pages. That is a content debt machine, and it produces the nine near identical
pages the same document warns against a few paragraphs later. Eleven routes with real
substance beat thirty thin ones, and thin pages lose the search positions they were
built to win. Rejected for phase one. The sub page structure is worth revisiting once
there is something true to put on each one.

**Six product brands.** Operations, Connect, Field, Scan, Intelligence, Integrations.
Six names is five too many for a platform with no customers on it yet. Every brand you
coin is a thing you then have to teach. Four surfaces named for what they plainly are,
the Front, the Desk, the Field and the Client View, need no teaching at all. Rejected.

**An insights or blog hub.** Content debt with no author behind it. Not in phase one.

**The eight staged prompts.** Written for a different tool, and the equivalent work is
already done here. The design package is the audit and the creative direction in one,
and it is approved.

---

## The warning worth keeping

Do not market this as a finished platform before the CAFM supports the commercial model:
real multi tenancy with strict separation, configurable roles, independently branded
client portals, tenant level settings and workflows, secure APIs, audit trails, data
export, and subscription entitlements per module.

That list is correct, and this site will be selling every item on it. The site can go
live before the platform ships, because the conversion action is a booked demo rather
than a signup. But the demo has to be real by the time traffic arrives. That is a
dependency on the platform build, and it belongs in that chat.
