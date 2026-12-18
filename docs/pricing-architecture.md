# Pricing architecture

Approved on 2026-12-17: pricing goes on the page. Pete's reasoning, which shapes the
tone: not knowing what something costs is the frustrating part of being a potential
client. So this page answers. It does not qualify, gate or route to a form before it
will tell you a number.

**The numbers below were approved by Pete on 2026-12-17** ("they're about right"). They
are built to stay changeable in one edit: the page renders entirely from
`src/lib/pricing.ts`, so a price change is one line and a redeploy.

---

## 1. Shape

Three packages, because a buyer needs to find themselves in five seconds, then an honest
add on table under them, because that is how it will actually be sold. No hidden tier,
no "contact us" where a number belongs, no per feature grid that takes a spreadsheet to
read.

### The Desk
The operating system for the office. Sites, assets, contracts, PPM schedules, reactive
work orders, SLA tracking, compliance records, quoting, reporting.

- **£295 per month** for the organisation, which includes three office users.
- **£45 per month** for each office user after that.

### The Desk and the Field
Everything above, plus the engineer workspace: jobs, site access details, asset history,
digital worksheets, photographs, signatures, parts, and the asset scanning that puts the
record in front of the engineer standing at the plant. Works with no signal and syncs
when it finds one.

- **£295 per month** base, as above.
- **£29 per engineer per month.**

### The whole line
Everything above, plus the two surfaces your clients see: the Client View, your customer
portal white labelled to your brand, and the Front, your website, built by Avorria and
wired to the same data.

- **£295 per month** base.
- **£29 per engineer per month.**
- **£145 per month** for the Client View, with no cap on client logins.
- **The Front** is quoted as a build. **£3,500 to build, £95 per month** to host, support
  and keep current.

## 2. The agents

Priced per agent, because nobody needs all six on day one and pretending otherwise is
how software gets sold to people who then do not use it.

| Agent | Monthly | Setup | Notes |
|---|---|---|---|
| AI Reception, voice and chat | £295 | £750 | Includes a number, and call minutes to a fair use ceiling |
| AI Dispatch | £195 | £500 | Proposes the schedule, a human sends it |
| AI Compliance | £145 | £500 | Reads certificates, flags what is missing or expiring |
| Talk to Quote | £195 | £500 | Voice or photograph to a priced draft |
| Quote and Invoice Chase | £95 | £250 | Chases on your behalf, stops when paid |
| Field Intelligence | £245 | £750 | Site and portfolio monitoring, recurring fault detection |

Every agent proposes. A person approves. Everything either of them does is logged.

## 3. The one off work

Said plainly, because this is where undisclosed pricing does the most damage.

| | |
|---|---|
| Implementation, configuration and training | **from £2,500** |
| Data migration from your current system | **from £1,500**, quoted once we have seen it |
| Integration with an existing system | **from £1,200** per system |
| Bespoke workflow engineering | Quoted against scope |

## 4. What the page must also say

- **Billed monthly or annually.** Two months free on annual, stated rather than implied.
- **No per client charge.** Add a client contract, add a site, add an asset, the price
  does not move. The only things that move it are office users and engineers.
- **What the setup fee buys**, itemised, because a setup fee with no detail reads as a
  tax.
- **What happens to your data if you leave.** Export is yours. Said on the pricing page,
  not buried in the terms, because an FM buyer who has been locked in once will look for
  this before they look at the price.
- **No minimum term on monthly.** If that is true. Pete to confirm.

## 5. Worked example, which the page should carry

A twenty engineer FM contractor with five office staff, on the whole line:

| | |
|---|---|
| The Desk, organisation | £295 |
| Two office users beyond the included three | £90 |
| Twenty engineers on the Field | £580 |
| The Client View | £145 |
| The Front, hosting and support | £95 |
| **Per month** | **£1,205** |

Plus £3,500 to build the website and from £2,500 to implement, once.

One worked example beats a tier grid, because the buyer does the arithmetic on the way
in rather than after a sales call.

## 6. Still open

Two claims on the page are currently written to a sensible default rather than to a
confirmed answer. Both are commercial commitments, so they want a real decision before
the site goes to production.

1. **The minimum term.** The page says monthly billing carries no minimum term beyond
   the implementation work already commissioned. That is the buyer friendly default and
   it reads well, but it is a commitment. Confirm or replace it.
2. **The fair use ceiling on AI Reception minutes.** The page currently says "a fair use
   ceiling" without a number, which is the weakest line on the page. A stated figure,
   plus a per minute rate above it, would be stronger and is what a buyer comparing
   against a call answering service will look for.

Settled: the numbers themselves, and the Front at £3,500 as a deliberate loss leader
into recurring revenue.
