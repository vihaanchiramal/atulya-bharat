import type { Metadata } from "next";
import { library } from "../../lib/content";

export const metadata: Metadata = { title: "Collections" };

export default function Collections() {
  const L = library();
  return (
    <div className="wrap entry">
      <h1>Collections</h1>
      <p className="summary">
        {L.collections.length} collections, grouped the way the library is organised.
      </p>
      {L.sections.map(s => (
        <div key={s.number}>
          <h2 className="sec">{s.title}</h2>
          <div className="grid">
            {s.collections.map(c => (
              <a className="card" key={c.slug} href={`/${c.slug}/`}>
                <h3>{c.title}</h3>
                <p className="count">{c.entries.length} entries</p>
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
