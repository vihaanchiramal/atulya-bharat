import type { Metadata } from "next";
import { library, hasPicture } from "../../lib/content";

export const metadata: Metadata = {
  title: "Picture credits",
  description: "Photographer, source and licence for every picture on this site.",
};

/**
 * The Creative Commons licences require title, author, source and licence for
 * each picture. Listing them here, and in the caption on each entry, is what
 * discharges that — not a line in a footer saying "images from Wikimedia".
 */
export default function Credits() {
  const L = library();
  const withPics = L.collections
    .map(c => ({ c, list: c.entries.filter(e => hasPicture(e.image)) }))
    .filter(x => x.list.length > 0);
  const total = withPics.reduce((n, x) => n + x.list.length, 0);

  return (
    <div className="wrap page">
      <h1 className="title">Picture credits</h1>
      <p className="summary">
        Every photograph here comes from Wikimedia Commons under a licence that permits
        reuse. Each is listed with its title, the photographer, a link to the file and the
        licence it was published under.
      </p>
      <p>
        {total.toLocaleString()} pictures. {(L.entries.length - total).toLocaleString()} entries
        have none — where no freely licensed photograph could be found, the entry shows no
        picture rather than a substitute.
      </p>
      <p>
        If a picture here is wrongly credited or wrongly licensed,{" "}
        <a href="mailto:theprojectdesk14@gmail.com">tell us</a> and we will correct it or
        take it down.
      </p>

      <div className="credits">
        {withPics.map(({ c, list }) => (
          <div key={c.slug}>
            <h3>{c.title}</h3>
            <ul>
              {list.map(e => {
                const i = e.image;
                if (!hasPicture(i)) return null;
                return (
                  <li key={e.slug}>
                    <a href={`/${c.slug}/${e.slug}/`}>{e.name}</a>
                    {" — "}
                    <a href={i.sourceUrl} rel="noopener">{i.title}</a>
                    {i.author && i.author !== "Unknown" ? ` by ${i.author}` : ""}
                    {", "}
                    {i.licenceUrl
                      ? <a href={i.licenceUrl} rel="license noopener">{i.licence}</a>
                      : i.licence}
                    {", via Wikimedia Commons"}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
