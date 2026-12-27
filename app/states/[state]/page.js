import { library } from "../../../lib/content.js";

export function generateStaticParams() {
  return library().states.map(s => ({ state: s.slug }));
}
export async function generateMetadata({ params }) {
  const { state } = await params;
  const s = library().states.find(x => x.slug === state);
  return { title: s ? s.name : "Not found" };
}

export default async function StatePage({ params }) {
  const { state } = await params;
  const s = library().states.find(x => x.slug === state);
  if (!s) return <div className="wrap entry"><h1>Not found</h1></div>;

  const byCollection = new Map();
  for (const e of s.entries) {
    const k = e.collectionTitle;
    (byCollection.get(k) || byCollection.set(k, []).get(k)).push(e);
  }

  return (
    <div className="wrap entry">
      <div className="crumb"><a href="/states/">By state</a></div>
      <h1>{s.name}</h1>
      <p className="summary">{s.entries.length} entries.</p>
      {[...byCollection.entries()].map(([title, list]) => (
        <div key={title}>
          <h2 className="sec">{title}</h2>
          <div className="grid">
            {list.map(e => (
              <a className="card" key={e.collectionSlug + e.slug}
                 href={`/${e.collectionSlug}/${e.slug}/`}>
                <h3>{e.name}</h3>
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
