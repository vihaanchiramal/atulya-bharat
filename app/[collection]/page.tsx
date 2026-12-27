import type { Metadata } from "next";
import { library, collection } from "../../lib/content";

type Params = { collection: string };

export function generateStaticParams(): Params[] {
  return library().collections.map(c => ({ collection: c.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<Params> }
): Promise<Metadata> {
  const { collection: slug } = await params;
  const c = collection(slug);
  return { title: c ? c.title : "Not found" };
}

export default async function CollectionPage({ params }: { params: Promise<Params> }) {
  const { collection: slug } = await params;
  const c = collection(slug);
  if (!c) return <div className="wrap entry"><h1>Not found</h1></div>;

  return (
    <div className="wrap entry">
      <div className="crumb"><a href="/collections/">Collections</a> &middot; {c.sectionTitle}</div>
      <h1>{c.title}</h1>
      <p className="summary">{c.entries.length} entries.</p>
      <div className="grid">
        {c.entries.map(e => (
          <a className="card" key={e.slug} href={`/${c.slug}/${e.slug}/`}>
            <h3>{e.name}</h3>
            <p>{e.region}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
