# BuildMachinesLab — website

Static site for BuildMachinesLab, an independent open robotics research lab.
Built with Astro. No client framework, no runtime dependencies, no backend.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # -> dist/
npm run preview  # serve the built site
```

---

## The one rule this codebase enforces

**A fact that has not been verified is `null`, and the components render nothing
for it.**

Every claim on the site comes from `src/data/`. There is no copy hardcoded into
markup. A missing repository link renders no button; a missing specification
renders no table. This is deliberate: the site's entire credibility argument is
that its claims are checkable, and one invented detail costs more than every
blank field combined.

Never replace a `null` with a plausible guess.

Related guarantees already wired in:

- `src/lib/links.ts` drops null links, so a "View the Repository" button
  **cannot** appear for a repository that is not public yet.
- Only the labels in `StatusLabel` (`src/data/projects.ts`) may be used for
  release state, and *in preparation* is never rendered as *available*.
- `src/components/Team.astro` prints a build warning while any profile is empty,
  and renders a visible `Name pending` placeholder so it cannot ship unnoticed.

---

## What still needs your input

Ordered by how much each one costs the site while missing.

### 1. Team profiles — `src/data/team.ts` (blocking)

Three empty entries. For each person: full name, affiliation, 2–4 research
interests, one concrete contribution sentence, and any of GitHub / Scholar /
website / LinkedIn / email.

Send the three personal websites and these get filled from them directly —
interests and contributions read better lifted from how each person already
describes their own work than from a summary of it.

Two rules baked into the file:

- **Affiliation is personal, never institutional-on-behalf-of-the-lab.** Write
  `BTech student at <institution>` on its own line. Never
  `Researcher at <institution> BuildMachinesLab` — that implies the institution
  operates or endorses the lab. This holds for IISc: individual affiliations are
  fine and accurate, an institutional one is not.
- **Bios state demonstrated work.** "Developed the Chilean mine digital-twin
  environment", not "visionary robotics researcher".

Photos go in `public/team/` as squares (512×512 is plenty); set `photo` to
`/team/name.jpg`. Without one, a typographic monogram renders — which looks
deliberate, so this is genuinely optional.

### 2. Project write-ups — `src/data/projects.ts`

Each project has `problem`, `built`, and `matters` set to `null`. These were
previously filled with prose that had not been approved and was partly inferred,
so it was removed rather than left in. Write them and the sections appear on the
case-study page; leave them null and the page stays as title, status, media, and
links.

The one-line `summary` on each project is taken from the brief's own wording.

### 3. Project specifications — `src/data/projects.ts`

Each project has a `facts` array with `value: null`. Fill what is verified and
leave the rest — the specification table renders only rows that have values, and
disappears entirely if none do.

Also needed per project:

- `status` — currently conservative. In particular, **the ICRA and RSS workshop
  acceptances are recorded as a lab-level proof point but are not attached to
  individual projects**, because I do not know which paper went where. Add
  `'Workshop accepted'` / `'Paper presented'` to the right project(s).
- `links` — paper, video, repo, docs, dataset. Each one that becomes non-null
  grows a button automatically.
- CADENCE: the research question, design, variables, and contribution are all
  `null` on purpose. I did not invent what the acronym stands for or what the
  480 trials found.

### 4. Media — `src/data/site.ts` (`heroMedia`) and each project's `media`

Drop files into `public/media/` and point at them:

```ts
media: {
  type: 'image',                  // or 'video'
  src: '/media/mine-overview.jpg',
  alt: 'Overview of the mine digital-twin environment',
  caption: 'Chilean mine digital twin — simulation capture',
}
```

Video uses `type: 'video'` with an optional `poster`; it autoplays muted and
looped, and holds the poster frame instead for anyone with reduced-motion on.

The caption is worth writing. Naming what the viewer is looking at is what
separates a real capture from decoration.

Until a slot is filled it renders a drawn engineering-grid viewport with a
centre reticle — clearly a design element, never mistakable for a screenshot of
work that does not exist.

### 5. Collaboration form endpoint — `src/data/site.ts` (`formEndpoint`)

The form has all seven fields, validation, a honeypot, and a thank-you page, but
**submissions are disabled until an endpoint is set**, and the page says so
plainly rather than dropping enquiries silently.

Create a form at [formspree.io](https://formspree.io) and paste the endpoint:

```ts
formEndpoint: 'https://formspree.io/f/xxxxxxxx',
```

Formspree is host-agnostic — it keeps working whether the site ends up on
Vercel, Netlify, or Hostinger's own hosting.

### 6. Contact and GitHub — `src/data/site.ts`

`email` and `github` are `null`. While null, the nav GitHub link, the footer
rows, and the "Visit GitHub" / "Contact the Lab" buttons all hide themselves
rather than pointing at nothing.

---

## Deployment

Domain is **buildmachineslab.com** (registered via Hostinger), already set as
`site` in `astro.config.mjs` for canonical URLs and the sitemap.

Static output, so any host works. On Vercel or Netlify: connect the repo, build
command `npm run build`, publish directory `dist`. Then point the domain at the
host by changing the nameservers or the A/CNAME records in Hostinger's DNS panel.

To host on Hostinger directly instead, run `npm run build` and upload the
contents of `dist/` — the Formspree form keeps working either way.

---

## Structure

```
src/
  data/          all facts and copy — the only place to edit content
  components/    presentational, no hardcoded claims
  layouts/       Base.astro: head, skip link, reveal observer
  pages/         index, projects/[slug], collaborate, collaborate/thanks, 404
  lib/           link helpers
  styles/        global.css — the whole design system
design/          identity study; working files, not part of the build
public/          static assets served as-is
```

Pages are generated from `projects` — adding a fourth project to the array
creates its case-study page, footer entry, and homepage panel with no other
edits.

### Design system notes

Two typefaces, and the split between them is the reason the site reads as
instrumentation rather than marketing: **Inter** carries prose, **IBM Plex Mono**
carries every piece of metadata — status labels, section indices, units, field
labels, captions.

**Light ground only.** There is no dark mode and no theme toggle — one set of
tokens, one background. Nothing on the site is black or pure white: the dark
tone is `#241E19`, a warm brown, and the grounds are warm off-whites.

| Token | | |
|---|---|---|
| `--paper` | `#FCFBF9` | page ground |
| `--sunken` | `#F4F2ED` | banded sections |
| `--ink` | `#241E19` | body text |
| `--accent` | `#C2570C` | links, buttons, labels — 4.4:1 on paper |
| `--accent-strong` | `#9D4409` | hover |

The logo's brighter saffron is a **logo colour only** (~3:1) and is never used
for text.

---

## Logo

**The artwork is the source of truth. The logo package that shipped with it is
not** — the package's own README admits it is a reconstruction, and it gets two
things wrong: it names the typeface as Comfortaa Bold (the artwork is a
hard-edged geometric monoline, not a rounded face), and it draws the symbol as
one connected staircase ribbon (the artwork has three separate squares).

So the logo is **traced from the artwork itself**:

```bash
node design/trace-logo.mjs
```

That script splits the source PNG into two masks by hue, upsamples 4× before
thresholding so the outlines are smooth rather than following the source's
antialiased staircase, runs each through potrace, rescales to a 1000-unit
viewBox at one decimal place, and writes:

| File | |
|---|---|
| `public/logo.svg` | The lockup — navy `#0C0950` symbol, saffron `#FC5906` wordmark |
| `public/favicon.svg` | Symbol only, cropped to its own bounding box. Lifts to `#B9BCD8` against dark browser chrome — the one place a dark variant is still needed |
| `design/marks/*` | Working copies plus raw path data |

Both colours were sampled from the artwork's pixels, not taken from the package.

`src/components/Logo.astro` renders it as a background-image. Set `height`;
width follows from the traced aspect ratio.

Consequences worth knowing:

- **There is no logo webfont.** The wordmark is outlines, so nothing to load and
  nothing to license.
- The lockup **cannot be re-typeset** — which is what a logo is.
- To change the artwork, replace the source and re-run the trace script. Do not
  hand-edit the generated SVGs.

Lowercase `buildmachineslab` is the logo. In running copy the name stays
**BuildMachinesLab**.

### Audit trail

`design/wordmark.html` documents what was measured off the artwork and why the
package was set aside — including the finding that the lettering was generated
rather than typeset (the `i` carries an angled shear that the `l` beside it
does not, so no font will ever match it exactly).

## Identity studies (superseded)

`design/logo-options.html` presents three logo directions — each with lockups,
favicon sizes, inverted and single-colour tests, and construction geometry.

```bash
node design/build-logo-page.mjs   # inlines the real fonts
node design/serve.mjs             # http://localhost:4444
```

All three come from the **mission** — building the infrastructure robot learning
runs on — rather than from the current projects. The vocabulary is engineering,
and there are no squares anywhere. Standalone, favicon-ready files live in
`design/marks/`:

| | Mark | Idea |
|---|---|---|
| A | Span | A Warren truss — a light structure that carries a load far heavier than itself |
| B | Keystone | An arch with the keystone cut out — the piece that makes the whole thing stand |
| C | Fulcrum | A beam on a knife edge — infrastructure is leverage, and a balance is what you measure with |

**Recommendation: B (Keystone).** The solid mass is what saffron needs to read
as a brand colour rather than a highlight; the two lighter marks go pale at small
sizes. **C (Fulcrum)** has the sharpest idea and the simplest shape, and is the
one to take if the identity should feel like an instrument rather than a
structure.

Current state: the nav is **wordmark-only** in saffron, which is a complete
identity on its own. `public/favicon.svg` carries **B as an interim** so nothing
ships with a placeholder glyph — swap in another mark file to change it.

To adopt one properly, put the mark's SVG into `src/components/Nav.astro`
alongside the wordmark and replace `public/favicon.svg`. All three share a
32-unit grid and a 2-unit stroke, so this is a copy rather than a redraw.
