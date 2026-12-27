import type { Metadata } from "next";
import { library, collection, entry, hasPicture } from "../../../lib/content";
import { sectionMeta } from "../../../lib/sections";

type Params = { collection: string; entry: string };

export function generateStaticParams(): Params[] {
  return library().collections.flatMap(c =>
    c.entries.map(e => ({ collection: c.slug, entry: e.slug })));
}

export async function generateMetadata(
  { params }: { params: Promise<Params> }
): Promise<Metadata> {
  const p = await params;
  const e = entry(p.collection, p.entry);
  return e ? { title: e.name, description: e.summary } : { title: "Not found" };
}

export default async function EntryPage({ params }: { params: Promise<Params> }) {
  const p = await params;
  const c = collection(p.collection);
  const e = entry(p.collection, p.entry);
  if (!c || !e) return <div className="wrap entry"><h1>Not found</h1></div>;

  // hasPicture narrows the union, so everything below it is known to exist.
  const img = hasPicture(e.image) ? e.image : null;
  const m = sectionMeta(c.section);

  return (
    <div className="wrap narrow page" data-pagefind-body
         style={{ ["--accent" as string]: m.colour, ["--tint" as string]: m.tint }}>
      <div className="crumb">
        <a href={`/browse/${c.sectionSlug}/`}>{m.menu}</a>
        <span>·</span>
        <a href={`/${c.slug}/`}>{c.title}</a>
      </div>
      <h1 className="title" data-pagefind-weight="10">{e.name}</h1>
      <div className="region"><i className="dot" />{e.region}</div>
      <p className="summary" data-pagefind-weight="3">{e.summary}</p>
      <span className="sr" data-pagefind-meta={`collection:${c.title}`} />
      <span className="sr" data-pagefind-meta={`region:${e.region}`} />

      {/* An entry with no free picture shows none. No placeholder, no stand-in. */}
      {img && (
        <figure className="lead">
          <img src={img.url} alt="" loading="lazy" />
          <figcaption>
            <a href={img.sourceUrl} rel="noopener">{img.title}</a>
            {img.author && img.author !== "Unknown" ? ` by ${img.author}` : ""}
            {img.licenceUrl
              ? <> &middot; <a href={img.licenceUrl} rel="license noopener">{img.licence}</a></>
              : ` · ${img.licence}`}
            {" "}&middot; via Wikimedia Commons
          </figcaption>
        </figure>
      )}

      <div className="body">
        {e.sections.map((s, i) => (
          <section key={i}>
            <h2>{s.heading}</h2>
            <p>{s.text}</p>
          </section>
        ))}
      </div>

      {e.didYouKnow && (
        <aside className="panel"><b>Did you know</b><p>{e.didYouKnow}</p></aside>
      )}

      {e.exploreNext && (
        <aside className="panel next">
          <b>Explore next</b>
          <p>{e.exploreNext}</p>
          {!!e.exploreNextLinks?.length && (
            <div className="chips">
              {e.exploreNextLinks.map(l => (
                <a key={l.collection + l.slug} href={`/${l.collection}/${l.slug}/`}>{l.name}</a>
              ))}
            </div>
          )}
        </aside>
      )}

      <div className="refs">
        {!!e.knowMore?.length && (
          <>
            <h3>Know more</h3>
            <ul>{e.knowMore.map((l, i) => (
              <li key={i}><a href={l.url} rel="noopener">{l.label ?? l.title ?? l.url}</a></li>))}</ul>
          </>
        )}
        {!!e.sources?.length && (
          <>
            <h3>Sources</h3>
            <ul>{e.sources.map((l, i) => (
              <li key={i}><a href={l.url} rel="noopener">{l.title ?? l.label ?? l.url}</a></li>))}</ul>
          </>
        )}
      </div>
    </div>
  );
}
