import type { Metadata } from "next";
import { library, coverFor } from "../../../lib/content";
import { sectionMeta } from "../../../lib/sections";

type Params = { section: string };

export function generateStaticParams(): Params[] {
  return library().sections.map(s => ({ section: s.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<Params> }
): Promise<Metadata> {
  const { section } = await params;
  const s = library().sections.find(x => x.slug === section);
  return s ? { title: sectionMeta(s.number).menu, description: s.title } : { title: "Not found" };
}

export default async function SectionPage({ params }: { params: Promise<Params> }) {
  const { section } = await params;
  const s = library().sections.find(x => x.slug === section);
  if (!s) return <div className="wrap page"><h1 className="title">Not found</h1></div>;

  const m = sectionMeta(s.number);
  const count = s.collections.reduce((n, c) => n + c.entries.length, 0);

  return (
    <div className="wrap page"
         style={{ ["--accent" as string]: m.colour, ["--tint" as string]: m.tint }}>
      <div className="crumb"><a href="/collections/">All collections</a></div>
      <span className="eyebrow"><i className="dot" />{m.menu}</span>
      <h1 className="title">{s.title}</h1>
      <p className="summary">{m.blurb} {count.toLocaleString()} entries across {s.collections.length} collections.</p>

      <div className="tiles">
        {s.collections.map(c => {
          const cover = coverFor(c.entries);
          return (
            <a className="tile" key={c.slug} href={`/${c.slug}/`}>
              <div className={`ph${cover ? "" : " none"}`}>
                {cover ? <img src={cover.thumbUrl} alt="" loading="lazy" />
                       : <span>{c.title.replace(/ of India$/, "")}</span>}
              </div>
              <div className="tt">
                <h3>{c.title.replace(/ of India$/, "")}</h3>
                <p>{c.entries.length} entries</p>
              </div>
              <i className="bar" />
            </a>
          );
        })}
      </div>
    </div>
  );
}
