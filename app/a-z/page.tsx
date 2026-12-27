import type { Metadata } from "next";
import { alphabetical, letterOf, library } from "../../lib/content";
import { sectionMeta } from "../../lib/sections";

export const metadata: Metadata = {
  title: "Index",
  description: "Every entry in the library, A to Z.",
};

export default function IndexPage() {
  const all = alphabetical();
  const L = library();

  const groups = new Map<string, typeof all>();
  for (const e of all) {
    const l = letterOf(e);
    const g = groups.get(l) ?? [];
    g.push(e);
    groups.set(l, g);
  }
  const letters = [...groups.keys()].sort((a, b) =>
    a === "#" ? 1 : b === "#" ? -1 : a.localeCompare(b));

  return (
    <>
      <div className="wrap page" style={{ paddingBottom: 8 }}>
        <h1 className="title">Index</h1>
        <p className="summary">
          All {all.length.toLocaleString()} entries, A to Z. Leading &ldquo;the&rdquo; is
          ignored, so the Ganga files under G.
        </p>
        <div className="tabs">
          <a href="/a-z/" aria-current="page">A to Z</a>
          <a href="/states/">By state</a>
        </div>
      </div>

      <div className="letterbar">
        {letters.map(l => <a key={l} href={`#${l === "#" ? "other" : l}`}>{l}</a>)}
      </div>

      <div className="wrap page alpha" style={{ paddingTop: 4 }}>
        {letters.map(l => (
          <section key={l}>
            <h2 id={l === "#" ? "other" : l}>{l}</h2>
            <ul>
              {groups.get(l)!.map(e => (
                <li key={e.collectionSlug + e.slug}>
                  <a href={`/${e.collectionSlug}/${e.slug}/`}>{e.name}</a>{" "}
                  <em style={{ color: sectionMeta(
                    L.collections.find(c => c.slug === e.collectionSlug)?.section ?? 0).colour }}>
                    {e.collectionTitle.replace(/ of India$/, "")}
                  </em>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
