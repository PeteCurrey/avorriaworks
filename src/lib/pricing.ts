/**
 * Every number on /pricing lives here and nowhere else.
 *
 * STATUS 2026-12-17: numbers approved by Pete. Changing a price is one edit here.
 * Still unconfirmed: the minimum term, and the fair use ceiling on AI Reception
 * minutes. See docs/pricing-architecture.md section 6.
 */

export const PRICING_INTRO = {
  kicker: 'Pricing',
  heading: 'What it costs, before you talk to anyone.',
  lead:
    'Nothing here is held back for a sales call. Adding a client, a site or an asset does not move the price. The only two things that move it are how many people sit at a desk and how many are out in vans.',
};

export type Package = {
  slug: string;
  name: string;
  summary: string;
  includes: string[];
  lines: { label: string; price: string; unit: string }[];
  featured?: boolean;
};

export const PACKAGES: Package[] = [
  {
    slug: 'desk',
    name: 'The Desk',
    summary: 'The operating system for the office.',
    includes: [
      'Sites, contracts and client records',
      'Asset register with full service history',
      'PPM schedules and reactive work orders',
      'SLA tracking and escalation',
      'Compliance and certification records',
      'Quoting, purchase orders and invoicing',
      'Reporting and board packs',
    ],
    lines: [
      { label: 'Your organisation, three office users included', price: '£295', unit: 'per month' },
      { label: 'Each office user after that', price: '£45', unit: 'per month' },
    ],
  },
  {
    slug: 'desk-and-field',
    name: 'The Desk and the Field',
    summary: 'The office, plus the people doing the work.',
    featured: true,
    includes: [
      'Everything in the Desk',
      'The engineer app, iOS and Android',
      'Scan an asset tag, see its history',
      'Digital worksheets, photographs and signatures',
      'Site access notes and risk assessments',
      'Parts, materials and time against the job',
      'Works with no signal, syncs when it finds one',
    ],
    lines: [
      { label: 'Your organisation, three office users included', price: '£295', unit: 'per month' },
      { label: 'Each engineer', price: '£29', unit: 'per month' },
    ],
  },
  {
    slug: 'whole-line',
    name: 'The whole line',
    summary: 'Everything above, plus the two surfaces your clients see.',
    includes: [
      'Everything in the Desk and the Field',
      'The Client View, white labelled to your brand',
      'No cap on client logins',
      'Your clients see jobs, assets and certificates',
      'The Front, your website, built by Avorria',
      'An enquiry on the site becomes a job in the Desk',
      'One domain, one brand, one supplier',
    ],
    lines: [
      { label: 'Your organisation, three office users included', price: '£295', unit: 'per month' },
      { label: 'Each engineer', price: '£29', unit: 'per month' },
      { label: 'The Client View', price: '£145', unit: 'per month' },
      { label: 'The Front, built once', price: '£3,500', unit: 'then £95 per month' },
    ],
  },
];

export const AGENT_PRICING = {
  heading: 'The agents, priced one at a time.',
  lead:
    'Nobody needs all six in the first month. Take the one that solves the thing keeping you at your desk on a Friday evening, and add the rest when they earn it.',
  items: [
    {
      name: 'AI Reception',
      monthly: '£295',
      setup: '£750',
      note: 'Voice and chat. Includes a number and call minutes to a fair use ceiling.',
    },
    { name: 'AI Dispatch', monthly: '£195', setup: '£500', note: 'Proposes the schedule. A person sends it.' },
    {
      name: 'AI Compliance',
      monthly: '£145',
      setup: '£500',
      note: 'Reads certificates, files them against the asset, flags what expires.',
    },
    { name: 'Talk to Quote', monthly: '£195', setup: '£500', note: 'Voice or photograph to a priced draft.' },
    {
      name: 'Quote and Invoice Chase',
      monthly: '£95',
      setup: '£250',
      note: 'Chases politely, stops the moment someone replies.',
    },
    {
      name: 'Field Intelligence',
      monthly: '£245',
      setup: '£750',
      note: 'Watches the estate. Repeat failures, ageing assets, sites quietly costing you money.',
    },
  ],
  honesty:
    'Every agent proposes and a person approves. Everything either of them does is written to an audit log you can read and export.',
};

export const ONE_OFF = {
  heading: 'The work that happens once.',
  lead:
    'Said plainly here, because a setup fee you only discover on a call is the thing that makes people distrust software companies.',
  items: [
    {
      label: 'Implementation, configuration and training',
      price: 'from £2,500',
      note: 'Your workflows, your roles, your branding, your people trained on it.',
    },
    {
      label: 'Migration from your current system',
      price: 'from £1,500',
      note: 'Quoted properly once we have seen what we are moving. Your history comes with you.',
    },
    {
      label: 'Integration with a system you already run',
      price: 'from £1,200',
      note: 'Per system. Accounts, telephony, document storage, whatever you are keeping.',
    },
    {
      label: 'Bespoke workflow engineering',
      price: 'quoted against scope',
      note: 'When your operation does something nobody else does, which it will.',
    },
  ],
};

export const WORKED_EXAMPLE = {
  heading: 'What a real one looks like.',
  lead: 'Twenty engineers, five people in the office, on the whole line.',
  rows: [
    { label: 'The Desk, your organisation', price: '£295' },
    { label: 'Two office users beyond the three included', price: '£90' },
    { label: 'Twenty engineers on the Field', price: '£580' },
    { label: 'The Client View', price: '£145' },
    { label: 'The Front, hosting and support', price: '£95' },
  ],
  total: { label: 'Per month', price: '£1,205' },
  footnote:
    'Plus £3,500 to build the website and from £2,500 to implement, both once. Billed annually, two months are free.',
};

export const PRICING_TERMS = [
  {
    q: 'Does the price go up when we win a contract?',
    a: 'No. Clients, sites, assets, work orders and certificates are not metered. Office users and engineers are the only two things you pay per head for.',
  },
  {
    q: 'What happens to our data if we leave?',
    a: 'It is yours and it leaves with you. Full export of every record, document and certificate, in a format you can load somewhere else. We will not hold your history to keep your subscription.',
  },
  {
    q: 'Monthly or annually?',
    a: 'Either. Annual billing takes two months off the year. Monthly is monthly, with no minimum term beyond the implementation work you have already commissioned.',
  },
  {
    q: 'What does the setup fee actually buy?',
    a: 'Your instance built and branded, your sites and assets loaded, your contracts and SLAs configured, your roles and permissions set, and your team trained on it. It is work we do, not a fee we charge.',
  },
];
