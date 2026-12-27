import type { Metadata } from "next";
import { library } from "../../lib/content";

export const metadata: Metadata = {
  title: "By state",
  description: "Entries tied to each state and union territory.",
};

export default function States() {
  const L = library();
  return (
    <div className="wrap page">
      <h1 className="title">Index</h1>
      <p className="summary">
        Entries tied to a particular place. Many — a script, a word, a mathematical
        idea — belong to no single state and are not listed here.
      </p>
      <div className="tabs">
        <a href="/a-z/">A to Z</a>
        <a href="/states/" aria-current="page">By state</a>
      </div>
      <div className="list" style={{ marginTop: 20 }}>
        {L.states.map(s => (
          <a key={s.slug} href={`/states/${s.slug}/`}>
            <b>{s.name}</b>
            <span>{s.entries.length} entries</span>
          </a>
        ))}
      </div>
    </div>
  );
}
