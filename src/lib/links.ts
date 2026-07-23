import type { Project } from '../data/projects';

/** Button wording per the brief. Order is deliberate: the paper is the
 *  strongest signal, the repository the most useful. */
const ORDER = ['paper', 'video', 'repo', 'docs', 'dataset'] as const;

const LABELS: Record<(typeof ORDER)[number], string> = {
  paper: 'Read the Paper',
  video: 'Watch the Footage',
  repo: 'View the Repository',
  docs: 'Documentation',
  dataset: 'Dataset',
};

/**
 * Turns the link record into a render list, dropping every null.
 * This is the mechanism that guarantees a "View the Repository" button can
 * never appear for a repository that is not public yet.
 */
export function projectLinks(links: Project['links']) {
  return ORDER.filter((key) => Boolean(links[key])).map((key) => ({
    key,
    label: LABELS[key],
    href: links[key] as string,
  }));
}
