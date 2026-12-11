/**
 * The three researchers.
 *
 * AFFILIATION RULE: `affiliation` describes the person, never the lab. Write
 * "BTech student at <institution>" on its own line. Never write
 * "Researcher at <institution> BuildMachinesLab" — that would imply the
 * institution operates or endorses the lab.
 *
 * BIO RULE: state demonstrated work, not adjectives. "Developed the Chilean
 * mine digital-twin environment" — not "visionary robotics researcher".
 *
 * Entries with `name: null` render as a visibly unfinished placeholder card
 * and print a build warning, so an incomplete team section cannot ship
 * unnoticed.
 */

export interface Member {
  name: string | null;
  /** Constant across the team — the lab role. */
  role: string;
  /** The person's own affiliation, e.g. 'BTech student at <institution>'. */
  affiliation: string | null;
  /** 2–4 research interests. Kept short; they render as inline tags. */
  interests: string[];
  /** One sentence, concrete: what this person actually built or ran. */
  contribution: string | null;
  /** Square photo in /public/team/. Null renders a typographic monogram. */
  photo: string | null;
  links: {
    scholar: string | null;
    github: string | null;
    website: string | null;
    linkedin: string | null;
    email: string | null;
  };
}

// Names are the exact self-authored forms from the RSS 2026 Subterra poster
// byline (Abhishek S*, Badrikanath Praharaj*, Sreeram MV* — equal contribution)
// and each person's own personal site. affiliation/interests/contribution are
// deliberately left null: the poster and Sreeram's site disagree on framing
// (final-year BTech / undergrad researcher vs predoctoral researcher), so those
// wait for the team to confirm rather than being guessed.
export const members: Member[] = [
  {
    name: 'Abhishek Seetharamu',
    role: 'Researcher, BuildMachinesLab',
    affiliation: 'Project Associate, Indian Institute of Science (IISc)',
    interests: ['Learning-Based Control', 'Multi-Agent RL', 'Agile Robotics', 'SLAM'],
    contribution: null,
    photo: null,
    links: {
      scholar: 'https://scholar.google.com/citations?user=4DxQJjsAAAAJ',
      github: 'https://github.com/abhishekss2490',
      website: 'https://abhishek-seetharamu.netlify.app/',
      linkedin: 'https://www.linkedin.com/in/abhishek---s/',
      email: null, // available on his site; left off the card by default
    },
  },
  {
    name: 'Badrikanath Praharaj',
    role: 'Researcher, BuildMachinesLab',
    affiliation: null, // TODO — confirm wording (his site: VIT Bhopal BTech ECE + IISc intern)
    interests: [],
    contribution: null, // TODO — confirm what he led
    photo: null,
    links: {
      // Scholar + LinkedIn are '#' placeholders on his site, so they stay null
      // until he sends real URLs. GitHub is certain: badri1401.github.io is
      // served from github.com/Badri1401 (same account as the Subterra repo).
      scholar: null,
      github: 'https://github.com/Badri1401',
      website: 'https://badri1401.github.io/',
      linkedin: null,
      email: null,
    },
  },
  {
    name: 'Sreeram MV',
    role: 'Researcher, BuildMachinesLab',
    affiliation: null, // TODO — his site says 'Predoctoral researcher, IISc HiRo Lab'; poster says undergrad — confirm
    interests: [],
    contribution: null, // TODO — confirm what he led
    photo: null,
    links: {
      scholar: 'https://scholar.google.com/citations?user=8nMFVGQAAAAJ&hl=en',
      github: 'https://github.com/Sreerammv',
      website: 'https://sreerammv.github.io/',
      linkedin: 'https://www.linkedin.com/in/mv-sreeram-2b4b4a251/',
      email: null, // available on his site; left off the card by default
    },
  },
];
