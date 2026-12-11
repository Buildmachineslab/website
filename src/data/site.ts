/**
 * Single source of truth for site-wide facts and copy.
 *
 * RULE FOR THIS FILE: never state something here that is not verifiably true.
 * Anything not yet confirmed is `null`. Components skip null fields entirely
 * rather than rendering a placeholder, so an unfilled fact is invisible —
 * never a fabricated one.
 */

export const site = {
  name: 'BuildMachinesLab',
  url: 'https://buildmachineslab.com',

  /** The one sentence the site opens with. User-directed 2026-07-22: state
   *  the act ("open-source" as a verb), never "open" as an adjective. */
  tagline:
    'We’re an independent robotics lab. We build environments and real-world datasets for robot learning, and we open-source what we build.',

  description:
    'BuildMachinesLab is an independent robotics lab that builds environments and real-world datasets for robot learning and open-sources what it builds.',

  /** Publication record. Verified from Google Scholar, arXiv, and workshop
   *  acceptances:
   *    Beyond Sum-of-Costs → RSS 2026, SBO workshop (Oral)
   *    Subterra            → RSS 2026, WPCIS workshop
   *    MineXplore          → ICRA 2026, Xplore workshop
   *    CADENCE             → ICRA 2026, Multi-Agent Robotic Systems workshop
   *    SENTINEL            → ICRA 2026, Uncertainty in Open-World Robotics workshop
   *
   *  COUNT THIS AGAINST `projects` WHENEVER A PAPER IS ADDED — the line is
   *  a claim about how many there are, so a stale number is a false one.
   *
   *  MUST say "workshop papers". Shortening this to "papers at ICRA 2026"
   *  would imply main-track acceptance, which is not what happened. */
  publications: 'Five workshop papers, 2026 — three at ICRA, two at RSS (including one oral).',

  /** ---- Contact & external presence. Fill in as they become real. ---- */

  /** Lab contact address, purchased through Hostinger 2026-07-23.
   *  NOTE: the mailbox exists but the domain's MX records do not yet — DNS for
   *  buildmachineslab.com is on Cloudflare, not Hostinger, so mail sent here
   *  will bounce until the MX/SPF/DKIM records are added there. Do not ship
   *  the site publicly before that is done. */
  email: 'robots@buildmachineslab.com' as string | null,

  /** Public GitHub organization hosting all open-source paper repositories. */
  github: 'https://github.com/Buildmachineslab' as string | null,

  /** Formspree endpoint for collaboration proposals.
   *  Host-agnostic, so it keeps working on Vercel, Netlify or Hostinger. */
  formEndpoint: 'https://formspree.io/f/xpqvklvp' as string,
} as const;

/** Collaboration page copy — section 14. */
export const collaborate = {
  heading: 'Propose a Collaboration',
  /** Footer invitation. Deliberately unrestricted — no list of qualifying
   *  categories; the user does not want to narrow who reaches out. */
  invite: 'Interested in working together?',
  formLede:
    'Have a difficult robotics environment, specialized task, dataset, or benchmark that should be made open and reproducible? Tell us what you are working on.',
  areas: [
    'Joint datasets and benchmarks',
    'Difficult real-world environments',
    'Robot-learning data collection',
    'Reproducibility studies',
    'Evaluation infrastructure',
    'Hardware-grounded experiments',
    'Open-source robotics research',
    'Specialized egocentric task data',
  ],
} as const;

/** Primary navigation. Three entries, no more. */
export const nav = [
  { label: 'Work', href: '/#work' },
  { label: 'Team', href: '/#team' },
  { label: 'Collaborate', href: '/collaborate' },
] as const;
