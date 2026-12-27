import type { Metadata } from "next";
import { library, hasPicture } from "../../lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "What this library is, how it was made, and what it does not claim.",
};

export default function About() {
  const L = library();
  const pics = L.entries.filter(e => hasPicture(e.image)).length;
  const words = L.entries.reduce(
    (n, e) => n + [...e.sections.map(s => s.text), e.didYouKnow, e.exploreNext]
      .join(" ").split(/\s+/).filter(Boolean).length, 0);

  return (
    <div className="wrap narrow page">
      <h1 className="title">About this library</h1>
      <p className="summary">
        Atulya Bharat is {L.entries.length.toLocaleString()} entries on India — its food,
        cloth, crafts, music, monuments, science, language and history — written to be
        read rather than skimmed.
      </p>

      <div className="body">
        <h2>What it is</h2>
        <p>
          {L.collections.length} collections, grouped into nine subjects, covering
          everything from street food to stepwells to the Kerala school of mathematics.
          Each entry runs to about six hundred words across eight sections, which is long
          enough to say something properly and short enough to read in one sitting. Every
          entry carries links to further reading and to the sources it draws on.
        </p>

        <h2>How it is written</h2>
        <p>
          Where a thing is disputed, the entry says so. Where a story is tradition rather
          than record, it is named as tradition. Where something went wrong — a reserve
          that lost all its tigers, a famine under a trading company, a reform that took a
          century — it is in the entry rather than left out. A library that only prints the
          flattering half is not much of a library.
        </p>
        <p>
          There are no claims here about medicine, healing or astrology. Historical systems
          of medicine are described as history, and where modern evidence exists it is
          reported as evidence.
        </p>

        <h2>The pictures</h2>
        <p>
          {pics.toLocaleString()} of the {L.entries.length.toLocaleString()} entries have a
          photograph, all of them freely licensed and taken from Wikimedia Commons, each
          credited to its photographer on the page and on the{" "}
          <a href="/credits/">credits page</a>.
        </p>
        <p>
          The remaining {(L.entries.length - pics).toLocaleString()} have none, and show
          none. No placeholder, no stock substitute, no generated image. Some subjects — a
          regional millet, a particular embroidery stitch, a mathematical rule — simply have
          no freely licensed photograph anywhere, and a blank space is more honest than a
          picture of something else.
        </p>

        <h2>Scale</h2>
        <p>
          About {Math.round(words / 1000).toLocaleString()},000 words in total, spread across{" "}
          {L.states.length} states and union territories, plus a great many entries that
          belong to no single place.
        </p>

        <h2>Corrections</h2>
        <p>
          If something here is wrong, please say so:{" "}
          <a href="mailto:theprojectdesk14@gmail.com">theprojectdesk14@gmail.com</a>. A
          wrong fact, a misattributed photograph, a licence recorded incorrectly — all of it
          is worth hearing about. Corrections are easier to make than to defend.
        </p>

        <h2>Reuse</h2>
        <p>
          The writing is under CC BY-SA 4.0 and may be reused on those terms. The pictures
          are not: each belongs to its photographer under its own licence. The{" "}
          <a href="/licence/">licence page</a> sets out both.
        </p>
      </div>
    </div>
  );
}
