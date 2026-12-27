import { library } from "../lib/content.js";

export default function Home() {
  const L = library();
  const words = L.entries.reduce(
    (n, e) => n + (e.sections || []).reduce((m, s) => m + s.text.split(/\s+/).length, 0), 0);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>A library of India, written to be read</h1>
          <p>
            {L.entries.length.toLocaleString()} entries on food, cloth, music, monuments,
            science and history — each one long enough to actually tell you something, with
            its sources attached and its uncertainties left in.
          </p>
          <div className="stats">
            <div><b>{L.entries.length.toLocaleString()}</b>entries</div>
            <div><b>{L.collections.length}</b>collections</div>
            <div><b>{Math.round(words / 1000).toLocaleString()}k</b>words</div>
            <div><b>{L.states.length}</b>states and territories</div>
          </div>
        </div>
      </section>

      <div className="wrap">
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
    </>
  );
}
