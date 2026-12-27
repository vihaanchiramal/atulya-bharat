import fs from "node:fs";
import path from "node:path";

/**
 * The whole library is one JSON file read at build time. 1,586 entries is
 * small enough that there is no reason for a database, and a static export
 * means every page is a file on disk by the time anyone visits.
 */
let cache = null;

export function library() {
  if (cache) return cache;
  const raw = fs.readFileSync(path.join(process.cwd(), "data", "content.json"), "utf8");
  const data = JSON.parse(raw);

  const collections = data.collections.map(col => ({
    ...col,
    entries: col.entries.map(e => ({ ...e, collectionSlug: col.slug, collectionTitle: col.title })),
  }));
  const entries = collections.flatMap(c => c.entries);

  // Sections, in the frozen order, each with its collections.
  const sections = [];
  for (const col of collections) {
    let s = sections.find(x => x.number === col.section);
    if (!s) sections.push((s = { number: col.section, title: col.sectionTitle, slug: col.sectionSlug, collections: [] }));
    s.collections.push(col);
  }
  sections.sort((a, b) => a.number - b.number);

  // States, counted across every entry that names one.
  const states = new Map();
  for (const e of entries)
    for (let i = 0; i < (e.states || []).length; i++) {
      const name = e.states[i], slug = (e.stateSlugs || [])[i] || slugify(name);
      const s = states.get(slug) || { name, slug, entries: [] };
      s.entries.push(e);
      states.set(slug, s);
    }

  cache = {
    project: data.project, phase: data.phase, collections, entries, sections,
    states: [...states.values()].sort((a, b) => b.entries.length - a.entries.length),
    withPicture: entries.filter(e => e.image?.status === "resolved").length,
  };
  return cache;
}

export const slugify = s =>
  String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function collection(slug) { return library().collections.find(c => c.slug === slug); }
export function entry(colSlug, entrySlug) {
  const c = collection(colSlug);
  return c && c.entries.find(e => e.slug === entrySlug);
}
export function entryByName(name) { return library().entries.find(e => e.name === name); }
