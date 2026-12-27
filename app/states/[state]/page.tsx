import type { Metadata } from "next";
import { library, type Placed } from "../../../lib/content";

type Params = { state: string };

export function generateStaticParams(): Params[] {
  return library().states.map(s => ({ state: s.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<Params> }
): Promise<Metadata> {
  const { state } = await params;
  const s = library().states.find(x => x.slug === state);
  return { title: s ? s.name : "Not found" };
}

export default async function StatePage({ params }: { params: Promise<Params> }) {
  const { state } = await params;
  const s = library().states.find(x => x.slug === state);
  if (!s) return <div className="wrap page"><h1>Not found</h1></div>;

  const byCollection = new Map<string, Placed[]>();
  for (const e of s.entries) {
    const list = byCollection.get(e.collectionTitle) ?? [];
    list.push(e);
    byCollection.set(e.collectionTitle, list);
  }

  return (
    <div className="wrap page">
      <div className="crumb"><a href="/a-z/">Index</a><span>·</span><a href="/states/">By state</a></div>
      <h1 className="title">{s.name}</h1>
      <p className="summary">{s.entries.length} entries.</p>
      {[...byCollection.entries()].map(([title, list]) => (
        <div key={title}>
          <h2 className="sec">{title}</h2>
          <div className="list">
            {list.map(e => (
              <a key={e.collectionSlug + e.slug} href={`/${e.collectionSlug}/${e.slug}/`}>
                <b>{e.name}</b>
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
