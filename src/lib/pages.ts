/**
 * Verbatim copy for every route below the home page.
 * Voice rules: no statistics, no testimonials, no stock words, no em dashes,
 * buyer language, British English. See docs/design-package.md.
 */

/* ---------- Shared FAQ, from the research ---------- */

export const FAQ = [
  {
    q: 'We already pay for Joblogic or Simpro. Why change?',
    a: 'Often you should not, yet. If your job system works and the problem is everything around it, we will build the website, the client view and the agents against what you already run, and say so in the first session.',
  },
  {
    q: 'What happens to our data if we leave?',
    a: 'You get it out. Full export of every table and every document, in a format you can read, whenever you ask. It is in the contract because it is the thing this market gets wrong most often.',
  },
  {
    q: 'Our engineers hate the app we have now.',
    a: 'So do most engineers we meet. The Field app is the surface we test hardest, on real phones, in buildings with no signal. It works offline and syncs when it can.',
  },
  {
    q: 'How long until it is live?',
    a: 'The first surface in about a month. The full line in a quarter, for most businesses. We will give you a date in week one and we will tell you early if it slips.',
  },
  {
    q: 'Is it really our brand?',
    a: 'Yes. Your domain, your logo, your colours, your login screen. Your customers never see our name unless you want them to.',
  },
  {
    q: 'What does it cost?',
    a: 'Every number is on the pricing page, including a worked example. There is a monthly that covers hosting, support, releases and the agents you run, and there is one off work to get you on it. We put the whole thing in writing before anything starts.',
  },
  {
    q: 'Who owns the code?',
    a: 'You own your data and your content outright. The platform is licensed to you for as long as you run with us, which is how any multi tenant product works. If you need owned code, we will quote that separately and tell you what it costs to run.',
  },
];

/* ---------- /platform ---------- */

export const PLATFORM = {
  kicker: 'Avorria Works',
  heading: 'The system your business runs on, wearing your name.',
  lead:
    'Avorria Works is our own operations platform for facilities management and service businesses. One spine of data, four surfaces on top of it, and every one of them branded as yours. Your clients and your engineers never see our name.',
  hero: { src: '/media/platform-hub.v1.webp', alt: 'An estate at night with connections drawn between its buildings' },

  surfacesHeading: 'Four surfaces, one spine.',
  surfacesLead:
    'Most operations run on four or five systems that each hold a piece of the truth. These are four views of the same record, so nothing is ever retyped and nothing disagrees.',
  surfaces: [
    {
      id: 'front',
      name: 'The Front',
      title: 'What the public sees',
      body:
        'Your website, your service pages, and the form where a new customer reports a fault. The enquiry lands as a job in the Desk with the site already matched, instead of as an email someone has to read and retype.',
      points: [
        'Your domain, your brand, built by Avorria',
        'Log a job, with site and asset matching',
        'Enquiries arrive as records, not as email',
        'Search built in, because the work has to be found',
      ],
    },
    {
      id: 'desk',
      name: 'The Desk',
      title: 'Where the work is run',
      body:
        'Sites, contracts, assets, PPM schedules, reactive jobs, SLAs, certificates, quotes, purchase orders and invoices. The board pack builds itself out of work that actually happened rather than out of a spreadsheet somebody maintains on a Friday.',
      points: [
        'Asset register with full service history',
        'Planned and reactive maintenance on one board',
        'SLA clocks that escalate before they breach',
        'Compliance records tied to the asset, not a folder',
        'Quoting, purchase orders and invoicing',
        'Reporting that reconciles because it is the same data',
      ],
    },
    {
      id: 'field',
      name: 'The Field',
      title: 'What the engineer carries',
      body:
        'The app on the phone in the van. Today is a list, each job opens with the access notes and the asset history already there, and scanning the tag on the plant brings up everything that has ever been done to it. It works in a basement with no signal and syncs when it finds one.',
      points: [
        'Scan an asset tag, get its whole history',
        'Site access, keys, permits and risk assessments',
        'Worksheets, photographs and signatures',
        'Parts, materials and time against the job',
        'Offline first, because plant rooms have no signal',
        'The fewest taps we can get away with',
      ],
    },
    {
      id: 'client-view',
      name: 'The Client View',
      title: 'What your customer logs into',
      body:
        'Your client sees their sites, their open jobs, their asset register, their upcoming visits and every certificate, under your brand on your domain. The call asking where things are stops coming, because the answer is already on their screen.',
      points: [
        'Multi site dashboard for the client',
        'Report a fault, track it to completion',
        'Certificates and documents, always current',
        'Upcoming planned visits',
        'SLA performance, visible to both of you',
        'No cap on how many of their people log in',
      ],
    },
  ],

  underneathHeading: 'What runs underneath.',
  underneathLead:
    'The part a buyer does not see on a demo and regrets not asking about eighteen months later.',
  underneath: [
    {
      title: 'Genuine multi tenancy',
      body:
        'Your instance is yours. Your data is separated at the database, not filtered in the application layer, which is the difference between a product and a shared spreadsheet with logins.',
    },
    {
      title: 'Roles that match your org chart',
      body:
        'Office, supervisor, engineer, subcontractor, client. Each sees what they should and nothing else, and you set it rather than asking us to.',
    },
    {
      title: 'An audit trail on everything',
      body:
        'Who changed what, when, and what it said before. Every action, including every action an agent takes. Exportable, because at some point somebody will ask you to prove it.',
    },
    {
      title: 'An API, and your export',
      body:
        'A documented API for the systems you are keeping, and a full export of every record and document whenever you want it. We do not keep your history as a way of keeping you.',
    },
  ],

  whiteLabelHeading: 'It is your product, not ours with your logo on it.',
  whiteLabel:
    'Your domain. Your logo on the login screen. Your colours in the client portal. Your name in the emails and on the certificates. We build it, we host it, we keep it current, and we stay out of the way. If you want to tell your clients it was built by Avorria, we would be glad. Nothing on the screen will say so unless you do.',

  migrationHeading: 'Moving across, without going dark.',
  migrationLead:
    'Nobody can stop running their business while their system changes. So we do not ask them to.',
  migration: [
    { when: 'First', title: 'We take a copy', body: 'Your sites, assets, contracts, open jobs and certificate history come across into a working instance while your current system keeps running.' },
    { when: 'Then', title: 'You check it', body: 'Your team works both systems for a short, agreed window and tells us what is wrong. Things are always wrong. That is what the window is for.' },
    { when: 'Then', title: 'We switch', body: 'On a date you picked, not one we needed. Your old system stays readable until you are certain.' },
    { when: 'After', title: 'We stay', body: 'Releases every week and a call every week. The first month after a switch is when you find the things nobody thought of.' },
  ],
};

/* ---------- /ai ---------- */

export const AI_PAGE = {
  kicker: 'The agents',
  heading: 'Everyone sells an AI receptionist. Ours raises the job.',
  lead:
    'The agents in this market mostly sit beside the system and hand you a transcript or a summary for someone to type in. Ours run inside the platform, on your data, writing to the same records your engineers and your clients already read. The call at ten past six becomes the job the engineer opens at half past, and nobody retypes anything.',
  hero: { src: '/media/ai-city.v1.webp', alt: 'A city at night with a curve of light running through it' },

  agentsHeading: 'Six agents. Take the one that solves Friday evening.',
  agentsLead:
    'Nobody needs all six in the first month. Each one is scoped in writing, priced on its own, and switched off as easily as it was switched on.',
  agents: [
    {
      id: 'reception',
      name: 'AI Reception',
      title: 'The phone and the chat, at any hour',
      body:
        'Answers, identifies who is calling and which of their sites it is, takes the fault, works out whether it is an emergency, raises the job and books the visit. Out of hours stops being a voicemail box that somebody listens to at seven the next morning.',
      approval: 'Books and raises within rules you set. Anything outside them goes to a person, and the call recording and transcript sit on the job.',
    },
    {
      id: 'dispatch',
      name: 'AI Dispatch',
      title: 'The schedule, proposed',
      body:
        'Reads the fault, works out the trade, checks what the contract actually says, and proposes the engineer and the slot against the SLA you signed rather than the one you wish you had signed.',
      approval: 'It proposes. A person sends it. It never moves a booked visit on its own.',
    },
    {
      id: 'compliance',
      name: 'AI Compliance',
      title: 'Certificates, read and filed',
      body:
        'Reads certificates and service sheets as they arrive, pulls out the asset, the date and the result, files it against the right record, and tells you what is expiring while there is still time to do something about it.',
      approval: 'Files automatically, flags anything it cannot read with confidence, and never marks an asset compliant on its own judgement.',
    },
    {
      id: 'talk-to-quote',
      name: 'Talk to Quote',
      title: 'A quote, spoken on site',
      body:
        'Your engineer describes the job out loud, or photographs it, standing in front of it. A priced draft against your own rates is waiting before they are back in the van, while the detail is still fresh and not three days cold.',
      approval: 'Drafts only. Nothing reaches a customer until someone has read it and pressed send.',
    },
    {
      id: 'chase',
      name: 'Quote and Invoice Chase',
      title: 'The follow up nobody does',
      body:
        'Chases the quotes that went quiet and the invoices that went unpaid, politely, on a schedule you set, in your tone. Stops the moment somebody replies, so nobody gets the fourth email after they have already paid.',
      approval: 'Sends from your address on templates you approved. Escalates to a person on the first sign of a dispute.',
    },
    {
      id: 'field-intelligence',
      name: 'Field Intelligence',
      title: 'Watching the estate, not the job',
      body:
        'Looks across the portfolio rather than at one work order. The asset that has failed four times this year, the site whose reactive spend has overtaken what replacement would cost, the contract quietly losing money every month.',
      approval: 'Reports and raises. It never commissions work or commits spend.',
    },
  ],

  governanceHeading: 'What they are not allowed to do.',
  governanceLead:
    'This is the part you should ask every vendor about, and the reason we put it in the middle of the page rather than in the terms.',
  governance: [
    {
      title: 'Nothing safety critical is automatic',
      body:
        'No agent signs off a fire door, closes a compliance item, certifies an asset or decides that something is safe. Those are human judgements with a human name against them, and they stay that way.',
    },
    {
      title: 'Propose, then approve',
      body:
        'Every agent has a line it cannot cross without a person. You set where that line sits per agent, and you can move it in either direction as you learn to trust it.',
    },
    {
      title: 'Everything is logged',
      body:
        'Every action an agent takes is written to the same audit trail as every action a person takes, with the input it worked from. You can read it, filter it and export it. If an agent got something wrong, you will be able to show exactly what happened.',
    },
    {
      title: 'It says when it does not know',
      body:
        'An agent that is not confident stops and asks rather than guessing confidently. We would rather it interrupt someone occasionally than be wrong quietly.',
    },
    {
      title: 'Your data stays yours',
      body:
        'The agents run on your instance against your records. Your operational data is not used to train anything, and it does not leave to be processed somewhere it should not be.',
    },
  ],
};

/* ---------- /websites ---------- */

export const WEBSITES = {
  kicker: 'The Front',
  heading: 'A website that files the job, not one that collects an email.',
  lead:
    'Most service business websites end at a contact form that lands in an inbox. Ours is the front door of the system: the enquiry arrives as a job, matched to the site, in front of the person who schedules it. It is the cheapest way into the platform and usually the first thing we build.',
  hero: { src: '/media/estate-wide.v1.webp', alt: 'A wide view of a managed estate at night' },

  buildHeading: 'What we build.',
  build: [
    {
      title: 'The site itself',
      body:
        'Fast, dark or light, built to your brand, written in your buyers words rather than ours. Service pages, sector pages, the work you have done, and the people who do it.',
    },
    {
      title: 'Log a job',
      body:
        'The form that matters. A customer reports a fault, picks their site, describes it, attaches a photograph, and it becomes a work order with the asset attached.',
    },
    {
      title: 'The client login',
      body:
        'The door through to the Client View, on your domain, so your customers never leave your brand to see their own jobs.',
    },
    {
      title: 'Found when they look',
      body:
        'Technical SEO done properly: structure, metadata, structured data, speed and the local and sector searches your buyers actually type. No keyword pages nobody reads.',
    },
  ],

  connectHeading: 'Why it matters that we built both.',
  connect:
    'An agency builds your site and hands it over. A software vendor sells you a system with a portal bolted on. Between them sits the gap every service business knows: the enquiry that arrived on the website and never became a job, the customer who rang because the portal was a different website with a different password. We build both ends, so there is no gap to fall into. One brand, one login, one supplier to call when something is wrong.',

  growthHeading: 'After it is live.',
  growthLead:
    'The site is not finished when it ships. It is the start of the thing we actually do.',
  growth: [
    { title: 'We run it', body: 'Hosting, monitoring, releases every week, and a call every week. No ticket queue and no account manager relaying messages to a developer.' },
    { title: 'We watch what happens', body: 'Which pages bring enquiries, which enquiries become jobs, which jobs become money. The site is judged on work won, not on sessions.' },
    { title: 'We keep building', body: 'New sector pages, new service pages, the next surface, the next agent. Each one goes on the same spine, so each is quicker than the one before.' },
  ],
};

/* ---------- /sectors/facilities-management ---------- */

export const SECTOR_FM = {
  kicker: 'Facilities management',
  heading: 'You are running somebody else’s buildings. On how many systems?',
  lead:
    'FM is the hardest version of this problem. Many clients, many sites, many assets, planned work and reactive work pulling against each other, compliance that has to be provable years later, and SLAs with money attached. Most of it is held together by people who know where things are.',
  hero: { src: '/media/sector-fm.v1.webp', alt: 'A managed estate at night, seen on approach' },

  runsOnHeading: 'What FM actually runs on.',
  runsOnLead:
    'Not the process document. The real thing, in most of the businesses we have sat in.',
  runsOn: [
    { title: 'A job system that holds jobs', body: 'It schedules and it invoices, and it is probably fine at that. What it does not hold is the client relationship, the asset history in a form anyone can use, or anything your customer can see.' },
    { title: 'A compliance folder', body: 'Certificates in shared storage, named inconsistently, filed by whoever happened to receive them. Findable, slowly, by one person who is on holiday.' },
    { title: 'A spreadsheet per client', body: 'Built by an account manager, maintained out of hours, and the only place some of the truth exists. It leaves when they do.' },
    { title: 'The phone', body: 'Clients ring to ask where their job is. Engineers ring to ask what is on site. The office answers both all day and calls it the job.' },
  ],

  changesHeading: 'What changes.',
  changes: [
    { title: 'The asset becomes the record', body: 'Every job, certificate, part and photograph attaches to the asset rather than to a month. When a client asks what has been done to that AHU since 2023, it is one screen.' },
    { title: 'Compliance stops being a search', body: 'Certificates are read as they arrive and filed against the asset. Expiry is something you are told about in advance rather than something you discover during an audit.' },
    { title: 'Your client stops ringing', body: 'They log in and see their sites, their jobs, their certificates and their SLA performance. The calls that stop are the ones that were never worth anyone’s time.' },
    { title: 'The board pack builds itself', body: 'Contract performance, SLA breaches, reactive against planned, spend by site. Out of the work that happened, not out of a spreadsheet assembled the night before.' },
    { title: 'Mobilisation stops being frightening', body: 'Winning a new contract means adding a client, their sites and their assets, and the same workflows apply. Not another spreadsheet and another way of doing it.' },
  ],
};

/* ---------- /sectors/service-and-trades ---------- */

export const SECTOR_TRADES = {
  kicker: 'Service and trades',
  heading: 'Eight engineers, no office manager, and the phone going while you are up a ladder.',
  lead:
    'Mechanical, electrical, plumbing, HVAC, fire, security, lifts. The work is the same shape as FM and the constraint is completely different: there is nobody spare. Every hour spent on admin is an hour not earning, and the call you miss is the job that went to whoever answered.',
  hero: { src: '/media/sector-trades.v1.webp', alt: 'Vans at a loading bay before first light' },

  caseHeading: 'The problem is not that you need more software.',
  case:
    'You have probably been sold a job system already, and you are probably using about a fifth of it. The constraint in a business this size is not features. It is that there are only so many of you, and the work that keeps the money moving, answering the phone, quoting, chasing, filing the certificate, all happens in the evening. So the question is not what else a system can do. It is what can be taken off you.',

  aiFirstHeading: 'Which is why we start with an agent, not a platform.',
  aiFirstLead:
    'For a business this size the order is usually backwards from what a software company would sell you. One agent, live in weeks, earning immediately. The platform comes later if it earns its place.',
  aiFirst: [
    { title: 'Start with the phone', body: 'AI Reception answers every call, day, night and while you are up a ladder. It takes the fault, finds the customer and books the visit. The missed call stops being the competitor’s job.' },
    { title: 'Then the quoting', body: 'Talk to Quote turns what you said standing in front of the work into a priced draft before you are back in the van. Quotes go out the same day instead of the following Sunday.' },
    { title: 'Then the chasing', body: 'Quote and Invoice Chase follows up what went quiet, politely, on a schedule, and stops the moment anyone replies. Nobody enjoys this job and nobody does it consistently.' },
    { title: 'Then, if it earns it, the rest', body: 'The Desk, the Field and a site your customers can log into. By that point you have seen the thing work and paid for it out of jobs you would not otherwise have won.' },
  ],

  changesHeading: 'What changes.',
  changes: [
    { title: 'Nothing rings out', body: 'Every call is answered and written down, including the ones at ten at night and the ones while you are already on a job.' },
    { title: 'Quotes go out same day', body: 'The gap between seeing the work and pricing it closes from days to minutes, which is most of why quotes get won.' },
    { title: 'Your evenings come back', body: 'The filing, the chasing and the certificate uploads happen as the work happens rather than at the end of the week.' },
    { title: 'You look bigger than you are', body: 'A customer portal, certificates that arrive on time and a phone that is always answered are how a ten person firm wins work off a hundred person firm.' },
  ],
};

/* ---------- /about ---------- */

export const ABOUT = {
  kicker: 'About',
  heading: 'We build the systems. Then we run them.',
  lead:
    'Avorria is a software and technology partner for businesses that maintain, manage and service physical things. We own the platform our clients run on, we build the websites and portals around it, and we stay on afterwards as the people who keep it working.',
  hero: { src: '/media/estate-wide.v1.webp', alt: 'A managed estate at night' },

  whyHeading: 'Why we narrowed to this.',
  why:
    'We spent years building websites and systems across every sector that would have us, and the work we were best at kept turning out to be the same work: operations. Jobs, assets, engineers, compliance, the places where a business loses money because two systems disagree. Facilities management and service businesses are where that problem is hardest and where it is worst served, because the market sells them software and leaves them to join it up themselves. So we stopped being a general agency. We would rather be the people who understand one industry properly than the people who can build anything for anyone.',

  howHeading: 'How we work with you.',
  how: [
    { title: 'We sit with your team first', body: 'Two sessions watching how the work really moves, including the spreadsheet nobody mentions and the thing everyone works around. You get a written map of it whether or not you go ahead with us.' },
    { title: 'We will tell you not to', body: 'If your job system is fine and the problem is everything around it, we will say so and build only what is missing. Selling you a migration you do not need is how this goes wrong for both of us.' },
    { title: 'Something is live in a month', body: 'Usually the website and the log a job route, or the first agent. Early, real, in front of customers, so you are judging a working thing rather than a slide.' },
    { title: 'We do not hand over and leave', body: 'Weekly releases and a weekly call, for as long as you run with us. The handover is the moment most of this industry stops caring, which is why we built the business so that we cannot.' },
  ],

  placesHeading: 'London and Chicago.',
  places:
    'A small team across two cities and two time zones, which turns out to suit an industry where things break early in the morning and late at night. The work is done by the people you meet.',
};

/* ---------- /demo ---------- */

export const DEMO = {
  kicker: 'Book a demo',
  heading: 'See it running before you decide anything.',
  lead:
    'Forty five minutes, with the person who would build it rather than a salesperson. If it is not right for you we will say so in the call, and tell you what we would do instead.',
  covers: [
    { title: 'The job board, with data like yours', body: 'Your kind of sites, your kind of assets, your kind of contracts. Not a demo tenant selling pizzas.' },
    { title: 'The engineer app, on a real phone', body: 'Including what it does when the signal goes, because that is the question that matters and it is usually avoided.' },
    { title: 'The client view, as your customer sees it', body: 'Under your brand, so you can judge whether you would be happy putting your name on it.' },
    { title: 'An honest answer on what it would take', body: 'Timeline, what the migration looks like, where the hard parts are in your particular business, and the cost.' },
  ],
  nextHeading: 'What happens next.',
  next:
    'We reply within one working day, from a person. We will ask two or three questions before the call so we can set the demo up with your kind of data in it. There is no sequence of emails afterwards. If you go quiet we will assume the answer was no and leave you alone.',
};
