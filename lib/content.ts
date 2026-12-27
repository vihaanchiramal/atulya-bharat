import fs from "node:fs";
import path from "node:path";

/* ------------------------------------------------------------------ *
 * The shape of the content, declared once.
 *
 * The useful part is Picture: an entry's image is EITHER a resolved
 * picture with a licence and an author, OR a marker saying none was
 * found. Writing it as a union means TypeScript refuses to let you read
 * `image.licence` without first checking `status === "resolved"` — which
 * is exactly the mistake that would break 190 of these entries.
 * ------------------------------------------------------------------ */

export type ResolvedPicture = {
  status: "resolved";
  file: string;
  url: string;
  thumbUrl: string;
  width: number | null;
  height: number | null;
  title: string;
  author: string;
  authorUrl: string | null;
  sourceUrl: string;
  licence: string;
  licenceUrl: string | null;
  attribution: string;
  modified: string | null;
  match: string | null;
};

export type MissingPicture = {
  status: "needs-search" | "unresolved" | "none-found";
};

export type Picture = ResolvedPicture | MissingPicture;

export const hasPicture = (p: Picture | null | undefined): p is ResolvedPicture =>
  !!p && p.status === "resolved";

export type Link = { label?: string; title?: string; url: string };
export type Section = { heading: string; text: string };
export type RelatedLink = {
  name: string; collection: string; collectionTitle?: string;
  section?: number; slug: string;
};

export type Entry = {
  number: number;
  slug: string;
  name: string;
  region: string;
  states?: string[];
  stateSlugs?: string[];
  scope?: string;
  summary: string;
  sections: Section[];
  didYouKnow: string;
  exploreNext: string;
  exploreNextLinks?: RelatedLink[];
  knowMore?: Link[];
  sources?: Link[];
  image?: Picture;
};

export type Collection = {
  slug: string;
  title: string;
  count: number;
  section: number;
  sectionTitle: string;
  sectionSlug: string;
  entries: Entry[];
};

/** An entry plus the collection it came from, which pages nearly always need. */
export type Placed = Entry & { collectionSlug: string; collectionTitle: string };
export type PlacedCollection = Omit<Collection, "entries"> & { entries: Placed[] };
export type SectionGroup = {
  number: number; title: string; slug: string; collections: PlacedCollection[];
};
export type State = { name: string; slug: string; entries: Placed[] };

export type Library = {
  project: string;
  phase: string;
  collections: PlacedCollection[];
  entries: Placed[];
  sections: SectionGroup[];
  states: State[];
  withPicture: number;
};

let cache: Library | null = null;

/**
 * The whole library is one JSON file read at build time. 1,586 entries is
 * small enough that there is no reason for a database, and a static export
 * means every page is a file on disk by the time anyone visits.
 */
export function library(): Library {
  if (cache) return cache;

  const raw = fs.readFileSync(path.join(process.cwd(), "data", "content.json"), "utf8");
  const data = JSON.parse(raw) as { project: string; phase: string; collections: Collection[] };

  const collections: PlacedCollection[] = data.collections.map(col => ({
    ...col,
    entries: col.entries.map(e => ({
      ...e, collectionSlug: col.slug, collectionTitle: col.title,
    })),
  }));
  const entries = collections.flatMap(c => c.entries);

  const sections: SectionGroup[] = [];
  for (const col of collections) {
    let s = sections.find(x => x.number === col.section);
    if (!s) {
      s = { number: col.section, title: col.sectionTitle, slug: col.sectionSlug, collections: [] };
      sections.push(s);
    }
    s.collections.push(col);
  }
  sections.sort((a, b) => a.number - b.number);

  const states = new Map<string, State>();
  for (const e of entries) {
    const names = e.states ?? [];
    for (let i = 0; i < names.length; i++) {
      const name = names[i];
      const slug = e.stateSlugs?.[i] ?? slugify(name);
      const s = states.get(slug) ?? { name, slug, entries: [] };
      s.entries.push(e);
      states.set(slug, s);
    }
  }

  cache = {
    project: data.project,
    phase: data.phase,
    collections,
    entries,
    sections,
    states: [...states.values()].sort((a, b) => b.entries.length - a.entries.length),
    withPicture: entries.filter(e => hasPicture(e.image)).length,
  };
  return cache;
}

export const slugify = (s: string): string =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const collection = (slug: string): PlacedCollection | undefined =>
  library().collections.find(c => c.slug === slug);

export const entry = (colSlug: string, entrySlug: string): Placed | undefined =>
  collection(colSlug)?.entries.find(e => e.slug === entrySlug);

/* ------------------------------------------------------------------ *
 * Cover pictures.
 *
 * Collection tiles and section cards need a representative photograph.
 * Rather than curating 41 of them by hand, take the widest picture in the
 * collection: big images are usually the better-composed ones, and it is
 * stable between builds because it depends only on the data.
 * ------------------------------------------------------------------ */

export function coverFor(entries: Placed[]): ResolvedPicture | null {
  let best: ResolvedPicture | null = null;
  for (const e of entries) {
    const i = e.image;
    if (!hasPicture(i)) continue;
    if (!best || (i.width ?? 0) > (best.width ?? 0)) best = i;
  }
  return best;
}

/** Every entry, A to Z, ignoring a leading "The ". */
export function alphabetical(): Placed[] {
  const key = (e: Placed) =>
    e.name.replace(/^(the|a|an)\s+/i, "").toLowerCase();
  return [...library().entries].sort((a, b) => key(a).localeCompare(key(b)));
}

/** The first letter an entry files under; anything non-A-Z files under #. */
export const letterOf = (e: Placed): string => {
  const c = e.name.replace(/^(the|a|an)\s+/i, "").trim()[0]?.toUpperCase() ?? "#";
  return /[A-Z]/.test(c) ? c : "#";
};
