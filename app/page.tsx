import { library, coverFor, hasPicture } from "../lib/content";
import { sectionMeta } from "../lib/sections";

/**
 * The hero is one named entry's photograph, so its credit comes from the same
 * data as every other picture and cannot drift out of sync. Change the name to
 * change the hero.
 */
const HERO_ENTRY = "Hampi";

export default function Home() {
  const L = library();
  const words = L.entries.reduce(
    (n, e) => n + [...e.sections.map(s => s.text), e.didYouKnow, e.exploreNext]
      .join(" ").split(/\s+/).filter(Boolean).length, 0);

  const heroEntry = L.entries.find(e => e.name === HERO_ENTRY);
  const hero = hasPicture(heroEntry?.image) ? heroEntry!.image : null;

  return (
    <>
      <section className="hero">
        {hasPicture(hero) && <img className="bg" src={hero.url} alt="" />}
        <div className="scrim" />
        <div className="wrap">
          <h1>Atulya <em>Bharat</em></h1>
          <p className="tag">
            A library of India — what it eats, weaves, builds, sings and remembers.
            {" "}{L.entries.length.toLocaleString()} entries, each long enough to actually
            tell you something, with its sources attached.
          </p>
          <div className="stats">
            <div><b>{L.entries.length.toLocaleString()}</b>entries</div>
            <div><b>{L.collections.length}</b>collections</div>
            <div><b>{Math.round(words / 1000).toLocaleString()}k</b>words</div>
            <div><b>{L.states.length}</b>states and territories</div>
          </div>
        </div>
        {hasPicture(hero) && (
          <div className="heroCredit">
            <a href={hero.sourceUrl} rel="noopener">{hero.title}</a>
            {hero.author && hero.author !== "Unknown" ? ` by ${hero.author}` : ""}
            {hero.licenceUrl
              ? <> · <a href={hero.licenceUrl} rel="license noopener">{hero.licence}</a></>
              : ` · ${hero.licence}`}
          </div>
        )}
      </section>

      <div className="wrap">
        {L.sections.map(s => {
          const m = sectionMeta(s.number);
          const count = s.collections.reduce((n, c) => n + c.entries.length, 0);
          return (
            <section className="band" key={s.number}
                     style={{ ["--accent" as string]: m.colour, ["--tint" as string]: m.tint }}>
              <div className="bandhead">
                <div>
                  <span className="eyebrow"><i className="dot" />{m.menu}</span>
                  <h2>{s.title}</h2>
                </div>
              </div>
              <p className="bandsub">{m.blurb} · {count.toLocaleString()} entries</p>
              <div className="tiles">
                {s.collections.map(c => {
                  const cover = coverFor(c.entries);
                  return (
                    <a className="tile" key={c.slug} href={`/${c.slug}/`}>
                      <div className={`ph${cover ? "" : " none"}`}>
                        {cover
                          ? <img src={cover.thumbUrl} alt="" loading="lazy" />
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
            </section>
          );
        })}
      </div>
    </>
  );
}
