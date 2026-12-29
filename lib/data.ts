// All the site's content lives here, so the components only read from it.
// Colours and sizes come from the rebuild guide; the words come from the Dec 2026 resume (public/resume.pdf).

/** The landing text. */
export const HERO = {
  name: ['Chanelle', 'Legrand'],
  blurb:
    'Full-stack software engineer who thrives on organizing complex systems: turning messy data into clean, reliable pipelines and optimizing cloud and DevOps infrastructure.',
  hint: 'Drag the circles around, or click one to open it',
};

export type Kind = 'Milestone' | 'Experience' | 'Project';

export type TimelineItem = {
  /** Also the card's element id: a circle with the same `card` scrolls here. */
  id: string;
  kind: Kind;
  title: string;
  dates: string;
  background: string;
  text: string;
  summary: string;
  bullets: string[];
  /** A screenshot in public/shots/, with alt text that says what it shows. `focus` is where the 16:9 crop anchors (default top). */
  shot?: { src: string; alt: string; focus?: string };
  links?: { label: string; url: string }[];
};

export const TIMELINE: TimelineItem[] = [
  {
    id: 'howard-start',
    kind: 'Milestone',
    title: 'Started at Howard',
    dates: '2022',
    background: '#9e3a33',
    text: '#fff',
    summary: 'Started my B.S. in Computer Science at Howard University in Washington, DC.',
    bullets: [],
  },
  {
    id: 'python-tutor',
    kind: 'Experience',
    title: 'Python Tutor, Howard',
    dates: 'Fall 2024 – May 2026',
    background: '#a8612a',
    text: '#fff',
    summary: 'Taught debugging, clean code, and modular design across Python I–III to 20+ students.',
    bullets: [
      'Held office hours, mostly helping students debug their code',
      'Did a lot of code-quality reviews, catching anti-patterns and showing cleaner, more modular ways to write it',
      'Helped students prepare and cram for finals',
    ],
  },
  {
    id: 'common-spaces',
    kind: 'Experience',
    title: 'Common Spaces',
    dates: 'Aug 2025 – now',
    background: '#c9a94a',
    text: '#14110d',
    summary:
      'Founder and software engineer. I designed, built and run the booking and payments platform for a DMV apartment-cleaning service where roommates split the cost. 50 clients booked since launch in December.',
    bullets: [
      'Split payments: the booker shares one link, each roommate pays their own share, and the cleaning is confirmed only once every room is paid. Links that expire unpaid are refunded automatically',
      'Stripe PaymentIntents with the Payment Element and Apple Pay / Google Pay, plus refunds through the API',
      'Booking state lives in the database, driven by signature-verified Stripe webhooks; idempotency keys prevent duplicate bookings and double charges on retries',
      'Twilio texts the cleaner sends with one tap as a booking moves along, plus booking and receipt emails whose templates are kept identical in TypeScript and Python by a parity test',
      'React, TypeScript and Vite on the front; FastAPI, SQLite and Alembic migrations on the back; deployed on Railway',
      'Tested end to end: 40+ Playwright tests that run against both an in-browser mock and the real backend, plus 180+ backend tests',
    ],
    shot: {
      src: '/shots/common-spaces.jpg',
      alt: 'The Common Spaces home page: the Common Spaces name with a yellow sparkle C, a line about residential cleaning in the DMV, and Book, See prices and Check my booking buttons.',
    },
    links: [{ label: 'commonspaces.app', url: 'https://commonspaces.app' }],
  },
  {
    id: 'saferoutedc',
    kind: 'Project',
    title: 'SafeRouteDC',
    dates: 'Nov 2025 – Jan 2026',
    background: '#3d7a4c',
    text: '#fff',
    summary: 'A pedestrian safety platform that routes people around emerging risk zones in Washington, DC.',
    bullets: [
      'Designed and deployed on a 3-tier AWS VPC with private EC2 and zero public ingress',
      'A real-time safety score fusing crime severity with time-decay weighting',
    ],
    shot: {
      src: '/shots/saferoutedc.jpg',
      focus: 'left top', // keeps the route panel in view
      alt: 'SafeRouteDC: two walking routes from Union Station to NoMa Metro drawn on a map of Washington, DC, each listed with its distance, time and safety score out of 100.',
    },
    links: [
      { label: 'Live demo', url: 'https://safe-route-dc-production.up.railway.app/' },
      { label: 'GitHub', url: 'https://github.com/pinklamb/Safe-Route-DC' },
    ],
  },
  {
    id: 'pulse',
    kind: 'Project',
    title: 'Pulse',
    dates: 'Apr – May 2026',
    background: '#2f7480',
    text: '#fff',
    summary: 'AI sales pipeline intelligence: tells sales teams which deals are quietly dying.',
    bullets: [
      'A 0 to 100 deal-risk scoring engine across 5 weighted factors, bucketing deals into red, yellow and green through four FastAPI endpoints',
      'Groq API (Llama 3.3 70B) with engineered prompts and a structured-output parser, behind a React/Vite dashboard with sortable risk tables and KPI cards',
    ],
    shot: {
      src: '/shots/pulse.jpg',
      alt: 'The Pulse dashboard: KPI cards for pipeline at risk, red and yellow deals and average days silent, a table of deals ranked by risk score, and a chart of reps by at-risk revenue.',
    },
    links: [
      { label: 'Live demo', url: 'https://pulse-frontend-production-20c1.up.railway.app/' },
      { label: 'GitHub', url: 'https://github.com/pinklamb/Pulse-backend' },
    ],
  },
  {
    id: 'graduated',
    kind: 'Milestone',
    title: 'Graduated',
    dates: 'May 2026',
    background: '#3a4c9a',
    text: '#fff',
    summary: 'B.S. Computer Science, Howard University.',
    bullets: [
      'Coursework: Data Structures & Algorithms, Operating Systems, Database Systems, Computer Networks, Cloud Computing',
    ],
  },
  {
    id: 'imperfect',
    kind: 'Experience',
    title: 'Imperfect',
    dates: 'Aug – Dec 2026',
    background: '#5a3f8f',
    text: '#fff',
    summary:
      'AI Product Engineer (contract sprint) at a YC-backed startup. Shipped the company’s first AI product from zero: a Slack-based LLM research agent that everyone on the team uses. I owned the backend, infrastructure and deployment.',
    bullets: [
      'A three-tier deep-research system (quick to in-depth) with atomic, swap-based updates, so the team can trade depth for cost on every run',
      'A citation-grounding pipeline, with a grounding library and a persistent web cache, that traces every claim to a fetched source',
      'Research data kept private to the team: domain-scoped private GCP buckets, with secrets mounted read-only on a VM behind an allowlist',
      'Keyless CI/CD on GCP Workload Identity Federation with automated health checks: merge to production in about 3 minutes',
      'Mutation testing (7 surviving mutants) caught a time-dependent bug days before it would have failed, and I drove the fixes across the codebase',
      'AI channel summaries in Slack, with pagination, threads, and human vs. bot attribution',
      'Authored and merged 40+ production PRs',
    ],
  },
  {
    id: 'krypton',
    kind: 'Project',
    title: 'Krypton',
    dates: 'Sep – Nov 2026',
    background: '#8f3f7a',
    text: '#fff',
    summary: 'Code-quality scoring for AI coding agents.',
    bullets: [
      'A CLI that scores each function’s syntax tree (nesting, paths, state), so agents refactor hotspots before a PR opens',
      'Moved the scoring engine from Python to Rust for memory safety and speed; only hashed structure leaves the machine',
    ],
    shot: {
      src: '/shots/krypton.jpg',
      alt: 'The krypton.software home page: the word krypton in a terminal font above a horse drawn in purple ASCII characters, with the line “Keep the reins on your code.”',
    },
    links: [{ label: 'krypton.software', url: 'https://krypton.software' }],
  },
  {
    id: 'now',
    kind: 'Milestone',
    title: 'Now',
    dates: 'Dec 2026',
    background: '#d9d2c5',
    text: '#14110d',
    summary:
      'Looking for full-time Founding Engineer or Full-Stack/Backend roles at early-stage startups, or on any team where I can contribute with high autonomy.',
    bullets: [],
  },
];

export type Circle = {
  /** The timeline card it scrolls to (TimelineItem.id). Its colour is that card's background. */
  card: string;
  heading: string;
  name: string;
  detail: string;
  /** Drawn instead of the full text when the circle is small (radius under 62). */
  short: string;
  /** Before the ×0.8 and the screen-size scale. */
  baseRadius: number;
};

export const CIRCLES: Circle[] = [
  { card: 'imperfect', heading: 'Experience:', name: 'Imperfect', detail: 'AI Product Engineer · 2026', short: 'Imperfect', baseRadius: 132 },
  { card: 'common-spaces', heading: 'Experience:', name: 'Common Spaces', detail: 'Founder · 2025–', short: 'Common Spaces', baseRadius: 126 },
  { card: 'krypton', heading: 'Project 1:', name: 'Krypton', detail: 'Rust · CLI · 2026', short: 'Krypton', baseRadius: 114 },
  { card: 'pulse', heading: 'Project 2:', name: 'Pulse', detail: 'FastAPI · React · Llama', short: 'Pulse', baseRadius: 98 },
  { card: 'saferoutedc', heading: 'Project 3:', name: 'SafeRouteDC', detail: 'AWS · maps · 2025', short: 'SafeRouteDC', baseRadius: 98 },
  { card: 'howard-start', heading: 'Howard University', name: 'B.S. Computer Science', detail: '2022–26', short: 'Howard B.S.', baseRadius: 92 },
  { card: 'python-tutor', heading: 'Experience:', name: 'Python Tutor', detail: 'Howard · 2024–26', short: 'Python Tutor', baseRadius: 80 },
];

/** Icon colours, used in turn down the skills grid. */

export const CONTACT = {
  email: 'chanellelegrand59@gmail.com',
  linkedin: 'https://www.linkedin.com/in/chanelle-legrand-4611bb211',
  github: 'https://github.com/pinklamb',
  resume: '/resume.pdf',
  place: 'Washington, DC',
  name: 'Chanelle Legrand',
};

/** The skills grid, in the guide's order. Each icon is public/icons/skills/<slug>.svg, made by scripts/make-skill-icons.mjs. */
export const SKILLS = [
  'Python', 'Rust', 'TypeScript', 'JavaScript', 'Java', 'C', 'C++', 'SQL', 'React', 'Vite', 'Tailwind CSS',
  'Node.js', 'Express', 'FastAPI', 'AWS', 'GCP', 'Docker', 'Terraform', 'Caddy', 'Linux', 'GitHub Actions',
  'Railway', 'Vercel', 'Stripe', 'Twilio', 'MCP servers', 'LLM agents', 'Llama',
];

export const skillSlug = (name: string) =>
  name.toLowerCase().replace(/\+/g, 'p').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/**
 * Earlier versions of this site, oldest first, in the "Previous portfolios" slideshow. `gif` is a 10-second looping
 * recording of that site in public/gifs/, cropped to the page (640 × 317).
 */
export type Edition = { edition: string; url: string; gif: { src: string; alt: string } };

export const EDITIONS: Edition[] = [
  {
    edition: 'v1',
    url: 'https://chanellelegrandportfolio.up.railway.app',
    gif: { src: '/gifs/v1.gif', alt: 'First portfolio: “Hi, my name is Chanelle LeGrand” in pink on a glowing pink gradient.' },
  },
  {
    edition: 'v2',
    url: 'https://editiontwo.up.railway.app',
    gif: { src: '/gifs/v2.gif', alt: 'Second portfolio: “Chanelle LeGrand, software engineer.” in serif type beside a spinning coral ASCII sphere.' },
  },
];
