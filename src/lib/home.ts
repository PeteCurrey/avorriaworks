/**
 * Home page content. Every string here is lifted verbatim from
 * docs/design-package.md. Build passes never paraphrase.
 */

export interface HeroBand {
  id: string;
  a: number;
  b: number;
  lines: string[];
  /** Band 3 uses the word-by-word snap, echoing the routes locking in. */
  snap?: boolean;
}

export const HERO_BANDS: HeroBand[] = [
  {
    id: 'b1',
    a: 0.0,
    b: 0.22,
    lines: ['Ten past six on a Tuesday.', 'A tenant reports no heating.'],
  },
  {
    id: 'b2',
    a: 0.26,
    b: 0.48,
    lines: ['By half past, the job is raised,', 'priced and routed.'],
  },
  {
    id: 'b3',
    a: 0.52,
    b: 0.72,
    lines: ['The engineer is on site before eight.', 'Everyone can see it happen.'],
    snap: true,
  },
];

export const HERO_SETTLE = {
  // 0.04 behind the last beat, matching the other two handovers. A wider gap
  // here made the dissolve into the headline twice as long as the rest.
  a: 0.76,
  b: 1.0,
  headline: ['One line, from the call', 'to the certificate.'],
  lead:
    'Avorria builds and runs the whole technology stack for facilities management and service businesses. Your website, your client portal, your engineer app, your back office, and the AI between them. One system, under your brand.',
};

/* ---- Section 2: the usual arrangement ---- */

export const ARRANGEMENT = {
  kicker: 'The usual arrangement',
  heading: 'Most service businesses run on four systems that have never met.',
  lead: 'It is nobody’s fault. It is how the market sells.',
  items: [
    {
      title: 'The website',
      body:
        'Built by a marketing firm who moved on. It generates enquiries that arrive as email and get typed in again by hand.',
    },
    {
      title: 'The job system',
      body:
        'Bought from a software vendor. It holds the work, and it holds it tightly. Getting your own data back out is a project.',
    },
    {
      title: 'The engineer app',
      body:
        'Built last, by the same vendor. Your engineers will tell you what they think of it, and they are usually right.',
    },
    {
      title: 'Everything else',
      body:
        'Spreadsheets, a shared mailbox, a WhatsApp group, and one person who knows where things are.',
    },
  ],
  close:
    'Four systems, four logins, four suppliers, and one line of work broken into four pieces.',
};

/* ---- Section 3: the four surfaces ---- */

export const SURFACES = {
  kicker: 'Avorria Works',
  heading: 'One platform. Four surfaces. Your brand on all of them.',
  lead:
    'Avorria Works is our own operations platform for facilities management and service businesses. It is multi tenant, so each client runs on their own instance, with their own branding, their own data and their own domain.',
  items: [
    {
      name: 'The Front',
      title: 'Your website',
      body:
        'The public site, the service pages and the log a job form. An enquiry becomes a job in the same system, without anyone retyping it.',
    },
    {
      name: 'The Desk',
      title: 'Your office',
      body:
        'Jobs, scheduling, quotes, purchase orders, invoicing and reporting. The board pack builds itself from the work that actually happened.',
    },
    {
      name: 'The Field',
      title: 'Your engineers',
      body:
        'The app your engineers use on site. Scan the tag on the plant and its whole history is already open. Works without signal, syncs when it gets one, and asks for the fewest taps we can get away with.',
    },
    {
      name: 'The Client View',
      title: 'Your customers',
      body:
        'Your client logs in and sees their sites, their jobs, their assets and their certificates. No phone call needed to find out where things are.',
    },
  ],
  close: 'One data spine underneath. One login per person. One supplier to call.',
};

/* ---- Section 4: the AI suite ---- */

export const AGENTS = {
  kicker: 'Agents',
  heading: 'Six agents that do the work nobody has time for.',
  lead:
    'Each one is scoped in writing, logged in your portal, and hands over to a person when it should. They run inside the platform, on your own data.',
  items: [
    {
      name: 'AI Reception',
      body:
        'Answers the phone and the chat, day or night. Takes the fault, finds the site, raises the job and books the visit. Out of hours stops being a voicemail box.',
    },
    {
      name: 'AI Dispatch',
      body:
        'Reads the fault, picks the trade, checks the contract and routes the nearest engineer against the SLA you actually signed.',
    },
    {
      name: 'AI Compliance',
      body:
        'Reads certificates as they arrive, files them against the asset, and tells you what expires before it expires.',
    },
    {
      name: 'Talk to Quote',
      body:
        'Your engineer describes the job out loud on site. A priced quote is drafted before they are back in the van.',
    },
    {
      name: 'Quote and Invoice Chase',
      body:
        'Chases the quotes nobody answered and the invoices nobody paid, politely, on a schedule, and stops the moment someone replies.',
    },
    {
      name: 'Field Intelligence',
      body:
        'Watches the estate rather than the job. Repeat failures, ageing assets, spend running ahead of replacement cost, and the sites that are quietly costing you money.',
    },
  ],
  honesty:
    'Where an agent is not certain, it says so and asks a person. Nothing it drafts goes out without someone approving it.',
};

/* ---- Section 7: how we work ---- */

export const STAGES = {
  kicker: 'How we work',
  heading: 'We do not hand over and leave.',
  items: [
    {
      when: 'Week 1',
      title: 'We sit with your team',
      body:
        'We spend two sessions watching how the work actually moves, not how the process document says it moves. You get a written map of your estate and a phased plan.',
    },
    {
      when: 'Month 1',
      title: 'The first surface goes live',
      body:
        'Usually the website and the log a job route, or the first agent. Live, measured, and in front of real customers from day one.',
    },
    {
      when: 'Quarter 1',
      title: 'The line joins up',
      body:
        'The Desk, the Field and the Client View come online against one data spine. Your old system is migrated, not abandoned mid air.',
    },
    {
      when: 'Ongoing',
      title: 'We run it',
      body:
        'Hosting, monitoring, releases every week, and a thirty minute call every week. New work goes on the same spine, so each piece is faster than the last.',
    },
  ],
};

/* ---- Section 8: closing ---- */

export const CLOSING = {
  heading: 'See it running before you decide anything.',
  body:
    'A demo is forty five minutes. We show you the job board, the engineer app on a real phone, and the client view, using data that looks like yours. If it is not right for you, we will say so.',
  cta: 'Book a platform demo',
};
