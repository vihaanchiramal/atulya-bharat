import type { Metadata } from "next";
import { library } from "../../lib/content";

export const metadata: Metadata = { title: "Browse by state" };

export default function States() {
  const L = library();
  return (
    <div className="wrap entry">
      <h1>Browse by state</h1>
      <p className="summary">
        Entries tied to a particular place. Many — a script, a word, a mathematical
        idea — belong to no single state and are not listed here.
      </p>
      <div className="grid">
        {L.states.map(s => (
          <a className="card" key={s.slug} href={`/states/${s.slug}/`}>
            <h3>{s.name}</h3>
            <p className="count">{s.entries.length} entries</p>
          </a>
        ))}
      </div>
    </div>
  );
}
