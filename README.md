# Atulya Bharat

A knowledge library of India: **1,586 entries** across **41 collections**, about
941,000 words, with freely licensed photographs on roughly 88% of them.

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export into out/, then builds the search index
```

`next.config.mjs` sets `output: "export"`, so the build produces a folder of
static files — no server runs in production. Netlify needs no adapter: build
command `npm run build`, publish directory `out`. Both are in `netlify.toml`.

`postbuild` runs Pagefind over the exported HTML. That has to happen after the
export, which is why it is a separate script rather than part of `build`.

## The content

Everything is in `data/content.json`, read at build time by `lib/content.ts`.
That file is the only thing in the project that knows where content comes from,
so swapping it for a Firebase read later touches one file and nothing else.

Its shape is declared in `lib/content.ts`. The part worth knowing:

```ts
type Picture = ResolvedPicture | { status: "needs-search" }
```

An entry's image is **either** a picture with a licence and an author **or** a
marker saying none was found. Written as a union, TypeScript will not let you
read `image.licence` without narrowing first — use the `hasPicture()` guard.
190 entries have no picture, so this is a real case, not a hypothetical.

**Entries without a picture show nothing.** No placeholder, no stock substitute,
no generated image. Some subjects simply have no freely licensed photograph, and
a blank space is more honest than a picture of something else.

## Structure

| Route | What it is |
|---|---|
| `/` | Photo hero, then the nine sections with collection tiles |
| `/browse/[section]/` | One section's collections |
| `/[collection]/` | A collection's entries as a photo grid |
| `/[collection]/[entry]/` | The entry |
| `/a-z/` | Every entry alphabetically (**not** `/index/` — that collides with directory-index handling on static hosts) |
| `/states/`, `/states/[state]/` | Entries tied to a place |
| `/search/` | Pagefind |
| `/about/`, `/credits/`, `/licence/` | |

`lib/sections.ts` holds the friendlier menu names and one colour per section.
Every colour clears 4.5:1 against the cream ground, so it can carry text rather
than only decorate, and the section name always sits beside it — colour is never
the only signal.

## Search

Pagefind rather than a client-side index: 941,000 words as a downloadable index
would be several megabytes before the first keystroke. Pagefind chunks it and
fetches only what a query needs.

Only entry pages are indexed — they carry `data-pagefind-body`. The entry name is
weighted ×10 and the summary ×3, so searching "Mysore" returns Mysore Pak and the
Mysore Palace ahead of the two hundred entries that merely mention it.

## The mark

A jaali lattice over a diagonal band of saffron, white and green.

Deliberately **not** the national flag and **not** the state emblem. The Flag Code
and the Emblems and Names Act 1950 cover the flag and the chakra; the State Emblem
of India (Prohibition of Improper Use) Act 2005 covers the lion capital. The three
colours themselves are not restricted, so a diagonal in those tones reads as India
with nothing to argue about. No chakra, no flag proportions, no pole.

## Editing, later

The site is static. When the editor is built, the shape is: editor writes to
Firebase → Netlify build hook → rebuild. The footer already has an inert **Log in**
slot, and `lib/content.ts` is the single seam to change.

## Licence

Text under CC BY-SA 4.0. Pictures under their own licences — see `/licence`.
Corrections: theprojectdesk14@gmail.com
