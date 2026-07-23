/**
 * The three projects. Presented as co-equal case studies — no flagship.
 *
 * SAME RULE AS site.ts: `null` means "not yet verified", and the components
 * omit null fields completely. Never replace a null with a plausible guess —
 * a missing spec reads as restraint, an invented one destroys the credibility
 * the rest of the site is built on.
 *
 * `statusLine` is a complete factual sentence (or two), not a vague label.
 * "Documentation in progress; open-source release in preparation." — never
 * "Coming soon". Every clause in it must be verifiable today.
 */

export interface Fact {
  label: string;
  value: string | null;
}

export interface Media {
  type: 'video' | 'image';
  src: string;
  poster?: string;
  alt: string;
  caption?: string;
  /** How the HOMEPAGE THUMBNAIL sits in its uniform 16:9 frame. The project
   *  page always shows the figure whole, so this only ever affects the index.
   *  'cover' = fills the frame; only for rendered scenes, where reframing is
   *  normal editorial cropping. 'contain' = shows everything; REQUIRED for
   *  plots, whose axes and legends must never be cut. */
  thumbFit?: 'cover' | 'contain';
}

export interface Project {
  slug: string;
  title: string;
  kind: string;
  /** One line, taken from the brief's own description of the project.
   *  Fallback only — `description` replaces it wherever it exists. */
  summary: string;
  /** The real 2–3 sentence explanation: what it is and what it was built
   *  from, its scale/fidelity with exact figures, and what it is for.
   *  Written strictly from the project's own paper — null until then. */
  description: string | null;
  /** Long-form sections. Null until written by the team — nothing here is
   *  inferred, and a null section renders nothing rather than filler. */
  problem: string | null;
  built: string | null;
  matters: string | null;
  facts: Fact[];
  /** Exact release/publication state, written as prose. Verified claims only. */
  statusLine: string;
  /** Any link left null renders no link at all. */
  links: {
    paper: string | null;
    video: string | null;
    repo: string | null;
    docs: string | null;
    dataset: string | null;
  };
  media: Media | null;
  figures: Media[];
}

export const projects: Project[] = [
  {
    slug: 'chilean-mine-digital-twin',
    // Exact title from the paper's own title page (MineXplore_v4_compressed.pdf).
    title:
      'MineXplore: An Open-Source Reinforcement Learning Exploration Benchmark for GNSS-Denied Underground Environment',
    kind: 'Digital-twin environment',
    summary:
      'A reproducible digital research environment based on a difficult industrial setting.',
    // Every figure below is quoted from MineXplore_v4_compressed.pdf. The PPO
    // result is deliberately omitted: the paper states "RL is not a
    // contribution of this paper", so quoting it would oversell the work.
    description:
      'An open-source MuJoCo navigation benchmark reconstructed from the Leung et al. 2017 Chilean underground copper mine survey — a 104,423 m² tunnel network spanning roughly 697 × 188 m, with LiDAR-sourced wall geometry, three terrain friction zones and a 5° global incline. The compiled model reproduces the source survey footprint at 0.9538 IoU, and its wall texture matches the real mine at 79.4% across six structural measures. It exists because subterranean simulation assets are predominantly Gazebo-based, and no publicly released MuJoCo environment was grounded in a real production mine.',
    problem: null,
    built: null,
    matters: null,
    facts: [
      // TODO: fill these in from the project's own documentation. Each row
      // appears only once it has a value.
      { label: 'Environment origin', value: null },
      { label: 'Simulation platform', value: null },
      { label: 'Scale / extent', value: null },
      { label: 'Robot platform', value: null },
      { label: 'Sensor suite', value: null },
      { label: 'Supported research questions', value: null },
    ],
    // Venue confirmed by the user 2026-07-23 from the Google Scholar entry:
    // ICRA 2026, "Workshop on Cross-Disciplinary aspects of Exploration in
    // Robotics, Reinforcement Learning and Search (Xplore)". Workshop, not
    // main track — the distinction must survive any future rewording.
    statusLine:
      'Accepted at the Xplore workshop, ICRA 2026. Documentation in progress; open-source release in preparation.',
    // arXiv:2606.04569, supplied by the user 2026-07-23 and checked against the
    // abstract page: title and all three authors match this entry exactly.
    links: {
      paper: 'https://arxiv.org/abs/2606.04569',
      video: null,
      repo: null,
      docs: null,
      dataset: null,
    },
    // Fig. 1 of the MineXplore paper — the LiDAR point cloud of the *source*
    // mine survey, cropped from page 1 and trimmed of its white page margins.
    // Caption follows the paper's own wording and is careful to call it the
    // source survey, not the reconstructed twin.
    media: {
      type: 'image',
      // -v2: the file was re-trimmed of its baked-in white page margins. The
      // filename carries the version because browsers cache /public assets by
      // URL — editing bytes under the same name ships a stale image.
      src: '/projects/chilean-mine/point-cloud-v2.webp',
      alt: 'Colour-mapped LiDAR point cloud of a winding underground mine corridor from the Chilean mine survey.',
      caption:
        'LiDAR point cloud of the Chilean underground mine survey — the source geometry the environment is reconstructed from.',
      thumbFit: 'cover',
    },
    figures: [],
  },

  {
    slug: 'hong-kong-tunnel-digital-twin',
    // Exact `title:` field from CITATION.cff. NOTE: this is a *software*
    // citation (type: software), not a paper — there is no Subterra paper.
    title: 'Subterra: A LiDAR-Validated Benchmark for GNSS-Denied Tunnel Navigation in MuJoCo',
    kind: 'Digital-twin environment',
    summary: 'A complex tunnel environment developed for robotics and autonomy research.',
    // Sourced from README.md, CITATION.cff and mujoco/validation/pipeline.html.
    // The capture location IS stated, in pipeline.html: "LiDAR point clouds and
    // robot odometry logs captured inside a shield-bored rail tunnel in Hong
    // Kong." Separately, the track furniture is modelled to HK MTR Urban Lines
    // spec (BS113A rail, 1435 mm gauge, monoblock sleepers at 0.60 m centres)
    // per generate_mujoco_tunnel.py — two distinct, independently sourced facts.
    description:
      'A MuJoCo simulation benchmark for GNSS-denied navigation, reconstructed directly from LiDAR and odometry logs captured inside a 351 m shield-bored rail tunnel in Hong Kong, with its track built to MTR Urban Lines specification. Every geometric claim is measured against the source capture: 2.46 cm mean surface error and 0.72 occupancy IoU, across 199 metrics in 18 validation categories. It ships with a navigation task in which a Unitree B2 quadruped traverses the bore from a 16-beam bearing-only LiDAR and drifting odometry — no GNSS, no map, no absolute heading.',
    problem: null,
    built: null,
    matters: null,
    facts: [
      { label: 'Environment origin', value: null },
      { label: 'Simulation platform', value: null },
      { label: 'Tunnel length / extent', value: null },
      { label: 'Robot platform', value: null },
      { label: 'Sensor suite', value: null },
      { label: 'Intended use cases', value: null },
    ],
    // The Subterra benchmark repository is public under CC-BY-4.0 (per its
    // README), so this may state "available" in the present tense.
    // Venue confirmed by the user 2026-07-23 from the RSS submission page:
    // RSS 2026 Workshop WPCIS, submitted 06 Jun 2026, CC BY 4.0.
    statusLine:
      'Accepted at the WPCIS workshop, RSS 2026. Public benchmark repository available (CC-BY-4.0).',
    links: {
      paper: null,
      video: null,
      // Subterra benchmark, hosted on Badri's GitHub account. Authorship is
      // equal contribution across all three (Abhishek S, Badrikanath Praharaj,
      // Sreeram MV — per the RSS 2026 poster byline), not a sole author.
      repo: 'https://github.com/Badri1401/Tunnel_RSS',
      docs: null,
      dataset: null,
    },
    // The team's own MuJoCo render of the reconstructed tunnel — their work,
    // not the source capture. Caption states only what the README verifies:
    // a ~351 m shield tunnel rebuilt from real LiDAR + odometry logs.
    media: {
      type: 'image',
      // -v2: the source render ended at y=658, below which the floor geometry
      // stopped and the tunnel lining showed through as a hard-edged band.
      // Cropped to 1280x655 so only the rendered floor remains.
      src: '/projects/hong-kong-tunnel/tunnel-render-v2.png',
      alt: 'MuJoCo render of the reconstructed shield tunnel — rails, sleepers and fasteners receding down the bore.',
      caption: 'The reconstructed shield tunnel in MuJoCo, rebuilt from real LiDAR and odometry logs.',
      thumbFit: 'cover',
    },
    figures: [],
  },

  {
    slug: 'cadence-mapf-hardware-trials',
    // Exact title from main.tex. Colon, and "Sum of Costs" unhyphenated —
    // both as the manuscript prints them.
    title: 'CADENCE: Predicting Realized MAPF Execution Time Beyond Sum of Costs',
    kind: 'Hardware-grounded study',
    summary:
      'Hardware-grounded research studying factors that affect multi-agent path-finding execution.',
    // Quoted from main.tex of CADENCE_arxiv_FIXED_v2. The M3 (interaction-
    // aware) tier is omitted on purpose: the paper declines to certify it,
    // calling it "not a settled effect-size claim".
    description:
      'A hardware study of how much of a multi-agent path-finding plan’s real execution time is predictable before any robot moves. 120 plans across 15 scenarios were each executed four times by seven differential-drive Pololu 3Pi+ robots in a 7×7 workcell tracked by an OptiTrack Prime 13W system, giving a 480-trial corpus. Adding primitive motion burden — turn count, consecutive-move runs, start–stop transitions — to sum-of-costs cuts held-out prediction error from 2.76 s to 1.42 s on scenarios withheld entirely from training.',
    problem: null,
    built: null,
    matters: null,
    facts: [
      // TODO: fill in from the paper. Do not paraphrase findings from memory.
      { label: 'Research question', value: null },
      { label: 'Experimental design', value: null },
      { label: 'Variables studied', value: null },
      { label: 'Hardware configuration', value: null },
      { label: 'What was measured', value: null },
      { label: 'Main contribution', value: null },
    ],
    // CORRECTED against main.tex of CADENCE_arxiv_FIXED_v2 (the current paper):
    // "480 scheduled executions; four per plan", "120 planned MAPF plans",
    // "a 480-trial hardware corpus". The earlier 476/119 figures came from a
    // superseded planning doc (PAPER_ACTION_PLAN_476_UPDATE.md) and appear
    // nowhere in the paper. Do not reintroduce them.
    // Venue confirmed by the user 2026-07-23 from the Google Scholar entry:
    // ICRA 2026, "Multi-Agent Robotic Systems: Real-World Collaboration and
    // Interaction Workshop". Workshop, not main track.
    statusLine:
      'Accepted at the Multi-Agent Robotic Systems workshop, ICRA 2026. 480-trial hardware corpus; dataset release planned.',
    // arXiv id from the Scholar record supplied by the user 2026-07-23
    // (arXiv:2606.04746). The only project with a public paper link so far.
    links: {
      paper: 'https://arxiv.org/abs/2606.04746',
      video: null,
      repo: null,
      docs: null,
      dataset: null,
    },
    // First-page figure of the CADENCE workshop paper (fig_intro_optitrack_
    // trace_only). Caption follows the paper's own wording; the hardware stack
    // (Pololu 3Pi+, OptiTrack Prime 13W) is stated in the paper's intro.
    media: {
      type: 'image',
      src: '/projects/cadence/optitrack-trace-v2.png',
      alt: 'OptiTrack motion-capture trajectories for seven robots crossing a 7×7 bottleneck; circles mark starts, squares mark goals.',
      caption:
        'Hardware OptiTrack traces for Robots 1–7 on a representative 7×7 bottleneck run (Pololu 3Pi+).',
      // A plot: the legend and grid must stay intact, so it is never cropped.
      thumbFit: 'contain',
    },
    figures: [],
  },

  {
    slug: 'sentinel-uncertainty-aware-slam',
    // Exact title from main.tex of sentinel_arxiv.zip. The paper sets it with
    // LaTeX ``…'' quotes; rendered here as curly quotes to match the site.
    title: 'Teaching Robots to Say “I Don’t Know”: SENTINEL for Uncertainty-Aware SLAM',
    kind: 'Hardware-validated method',
    summary:
      'A reliability estimator that lets a low-cost LiDAR report when its own measurements cannot be trusted.',
    // Every clause below is from the paper's own abstract and Fig. 1 caption.
    // Deliberately omits the per-condition R_geo scores (0.951 clean / 0.651
    // glass etc.) — those are results, and the team has not approved
    // surfacing project metrics beyond what each description already carries.
    description:
      'A training-free, label-free reliability estimator that gives range-only 2D LiDAR the failure-diagnosis channel it physically lacks — low-cost units have no intensity return, so a glass or mirror surface corrupts a scan silently. SENTINEL fuses geometry-based scan statistics with cross-modal LiDAR–RGB-D depth consistency into a per-scan score in [0, 1]; below threshold it suppresses the scan and falls back to calibrated wheel odometry rather than letting the map degrade unnoticed. It is validated entirely on real hardware — a GEFIER R1 skid-steer carrying a $230 RPLidar A2M12 and a $300 RealSense D435i, running on the onboard CPU with no GPU — across a 185 × 245 cm arena of transparent and reflective failure surfaces, because none of these failure modes occur in simulation.',
    problem: null,
    built: null,
    matters: null,
    facts: [
      { label: 'Method', value: null },
      { label: 'Sensor suite', value: null },
      { label: 'Robot platform', value: null },
      { label: 'Arena / conditions', value: null },
      { label: 'What was measured', value: null },
      { label: 'Main contribution', value: null },
    ],
    // Venue from the arXiv comments field, confirmed by the user 2026-07-23:
    // "accepted at Uncertainty in Open-World Robotics Workshop in conjunction
    // with ICRA 2026". Workshop, not main track.
    statusLine:
      'Accepted at the Uncertainty in Open-World Robotics workshop, ICRA 2026.',
    links: {
      paper: 'https://arxiv.org/abs/2606.04853',
      video: null,
      repo: null,
      docs: null,
      dataset: null,
    },
    // Fig. 1 of the paper (robot_photo_paper.jpg), resized 3629x2721 -> 1600px
    // and converted to webp. The only real photograph on the site; caption
    // follows the paper's own figure caption, including the sensor prices,
    // which are the point — the whole method targets budget hardware.
    media: {
      type: 'image',
      src: '/projects/sentinel/gefier-r1-platform.webp',
      alt: 'Close-up photograph of the GEFIER R1 skid-steer robot, with its RPLidar A2M12 and Intel RealSense D435i labelled.',
      caption:
        'The GEFIER R1 platform — a range-only RPLidar A2M12 ($230) and an Intel RealSense D435i ($300). SENTINEL runs on the onboard CPU, with no GPU.',
      // 'contain' despite being a photograph: the sensor callouts function as
      // a legend, and a 16:9 crop of this 4:3 frame cut "Intel RealSense
      // D435i" mid-word. Same rule that keeps CADENCE's plot uncropped.
      thumbFit: 'contain',
    },
    figures: [],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
