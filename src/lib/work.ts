/**
 * Selected work. Three real Avorria builds.
 * EntireFM and Alkota UK cleared to be named by Pete on 2026-12-17.
 * Avorria Contractors USA is Avorria owned.
 * Warrior Logistics is withdrawn and does not appear.
 * No results or figures are claimed for any of them.
 */

export interface CaseStudy {
  slug: string;
  title: string;
  sector: string;
  tags: string[];
  image: string;
  width: number;
  height: number;
  summary: string;
  situation: string;
  built: string[];
  now: string;
}

export const WORK: CaseStudy[] = [
  {
    slug: 'entirefm',
    title: 'EntireFM',
    sector: 'Facilities management',
    tags: ['Platform', 'Client portal', 'Engineer app'],
    image: '/media/work-entirefm.v1.webp',
    width: 1200,
    height: 799,
    summary:
      'A CAFM platform for a 200 person facilities management business: jobs, assets, compliance and engineers in the field.',
    situation:
      'A facilities management business of about 200 people, running a national contract base on a job system that held the work but would not let it out, with reporting assembled by hand every month.',
    built: [
      'A job and work order spine covering raise, price, route, attend and sign off',
      'An asset register with maintenance plans against each site',
      'Compliance records and certificates filed against the asset, not the email thread',
      'An engineer app built for buildings with no signal',
      'A client view so the customer can see their own sites without ringing the office',
    ],
    now:
      'The work, the assets and the compliance record sit in one place, and the people who need to see it can see it themselves. We continue to run and extend it.',
  },
  {
    slug: 'avorria-contractors-usa',
    title: 'Avorria Contractors USA',
    sector: 'Construction compliance',
    tags: ['Platform', 'Compliance', 'Documents'],
    image: '/media/work-contractors.v1.webp',
    width: 1600,
    height: 900,
    summary:
      'Health and safety, compliance and document control for contractors across the United States.',
    situation:
      'Contractors working across multiple states, each with its own paperwork, and no single place where a document could be found, dated and trusted.',
    built: [
      'Document control with version history and expiry tracking',
      'Health and safety records held against the job and the person',
      'Compliance workflows that chase what is missing before it is overdue',
      'An admin view that shows exposure across every active contract',
    ],
    now:
      'This is an Avorria owned platform. It is the clearest example of the compliance layer we build into client estates, and we can show it running in a demo.',
  },
  {
    slug: 'alkota-uk',
    title: 'Alkota UK',
    sector: 'Industrial distribution',
    tags: ['Website', 'Commerce', 'Growth'],
    image: '/media/work-alkota.v1.webp',
    width: 1400,
    height: 1120,
    summary:
      'Corporate site and a parts, attachments and chemicals store for the UK distributor of an American pressure washer brand.',
    situation:
      'A UK distributor selling industrial cleaning equipment, with a catalogue of parts, attachments and chemicals that customers could only order by phoning in.',
    built: [
      'A corporate site that reads as the brand it represents',
      'A parts, attachments and chemicals store with real stock behind it',
      'Search and content built so the parts are findable by the names fitters use',
      'Enquiry routes that reach a person rather than a shared mailbox',
    ],
    now:
      'The site carries the catalogue and the enquiries, and we continue to run it. It is the clearest example of the Front surface standing on its own.',
  },
];

export const workBySlug = (slug: string) => WORK.find((w) => w.slug === slug);
