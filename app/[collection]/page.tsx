import type { Metadata } from "next";
import { library, collection, hasPicture } from "../../lib/content";
import { sectionMeta } from "../../lib/sections";

type Params = { collection: string };

export function generateStaticParams(): Params[] {
  return library().collections.map(c => ({ collection: c.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<Params> }
): Promise<Metadata> {
  const { collection: slug } = await params;
  const c = collection(slug);
  return c ? { title: c.title, description: `${c.entries.length} entries.` } : { title: "Not found" };
}

export default async function CollectionPage({ params }: { params: Promise<Params> }) {
  const { collection: slug } = await params;
  const c = collection(slug);
  if (!c) return <div className="wrap page"><h1 className="title">Not found</h1></div>;

  const m = sectionMeta(c.section);
  const sectionSlug = c.sectionSlug;
  const withPics = c.entries.filter(e => hasPicture(e.image)).length;

  return (
    <div className="wrap page"
         style={{ ["--accent" as string]: m.colour, ["--tint" as string]: m.tint }}>
      <div className="crumb">
        <a href="/collections/">Collections</a>
        <span>·</span>
        <a href={`/browse/${sectionSlug}/`}>{m.menu}</a>
      </div>
      <span className="eyebrow"><i className="dot" />{m.menu}</span>
      <h1 className="title">{c.title}</h1>
      <p className="summary">
        {c.entries.length} entries
        {withPics < c.entries.length &&
          <span style={{ color: "var(--muted)", fontSize: 16 }}>
            {" "}· {c.entries.length - withPics} without a picture
          </span>}
      </p>

      <div className="tiles">
        {c.entries.map(e => {
          const img = hasPicture(e.image) ? e.image : null;
          return (
            <a className="tile" key={e.slug} href={`/${c.slug}/${e.slug}/`}>
              <div className={`ph${img ? "" : " none"}`}>
                {img ? <img src={img.thumbUrl} alt="" loading="lazy" />
                     : <span>{e.name}</span>}
              </div>
              <div className="tt">
                <h3>{e.name}</h3>
                <p>{e.region}</p>
              </div>
              <i className="bar" />
            </a>
          );
        })}
      </div>
    </div>
  );
}
