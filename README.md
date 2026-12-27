# Atulya Bharat

A knowledge library of India: **1,586 entries** across **41 collections**, about
941,000 words, with freely licensed photographs for roughly 88% of them.

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export into out/
```

`next.config.mjs` sets `output: "export"`, so `npm run build` produces a folder of
static files. Netlify needs no adapter: build command `npm run build`, publish
directory `out`.

## Where the content lives

Everything is in `data/content.json` — one file, read at build time by
`lib/content.js`. Its shape:

```
{ project, phase, generated, collections: [
    { slug, title, section, sectionTitle, sectionSlug, count, entries: [
        { number, slug, name, region, states[], stateSlugs[], scope,
          summary, sections: [{heading, text}] x8,
          didYouKnow, exploreNext, exploreNextLinks: [{name, collection, slug}],
          knowMore: [{label, url}], sources: [{title, url}],
          image: { status, file, url, thumbUrl, width, height, title,
                   author, sourceUrl, licence, licenceUrl, attribution, match }
        } ] } ] }
```

`image.status` is `"resolved"` or `"needs-search"`. **An entry whose picture is not
resolved shows no picture** — no placeholder, no stand-in, no generated image. That is
deliberate: 190 entries have no freely licensed photograph, and an honest gap is better
than a misleading illustration.

## Pictures and credit

Photographs come from Wikimedia Commons. Every one carries its title, photographer,
source link and licence, shown in the caption on the entry and listed in full at
`/credits`. The CC licences require all four; a generic "images from Wikimedia" line
does not satisfy them.

`image.attribution` is a ready-made string if you need one.

## Licence

Text under CC BY-SA 4.0. Pictures under their own licences — see `/licence`.
