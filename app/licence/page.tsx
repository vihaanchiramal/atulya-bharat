import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Licence and reuse",
  description: "How the text and the pictures on this site may be reused.",
};

export default function Licence() {
  return (
    <div className="wrap narrow page">
      <h1 className="title">Licence and reuse</h1>

      <div className="body">
        <h2>The writing</h2>
        <p>
          The text of this library is published under the{" "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="license noopener">
            Creative Commons Attribution-ShareAlike 4.0 International licence
          </a>. You may copy it, adapt it and use it commercially, provided you credit
          Atulya Bharat, link to the licence, and release what you make from it under the
          same terms.
        </p>

        <h2>The pictures</h2>
        <p>
          Pictures are not covered by that licence. Each one belongs to its photographer
          and carries its own terms — most are CC BY or CC BY-SA, some are public domain.
          The licence for every picture is named in its caption and listed on the{" "}
          <a href="/credits/">credits page</a>. If you reuse a picture, follow its licence,
          not this page.
        </p>

        <h2>Photographs of buildings and monuments</h2>
        <p>
          India has freedom of panorama: section 52(1)(s) and (t) of the Copyright Act 1957
          permits photographs of architecture and of sculptures permanently sited in public
          places, and such photographs do not infringe the copyright in the work depicted.
        </p>
        <p>
          Separately, the Archaeological Survey of India requires permission for commercial
          photography at protected monuments. That is a regulatory matter between the
          photographer and the ASI rather than a question of copyright, and it is not
          something this licence can grant or withhold.
        </p>

        <h2>Corrections</h2>
        <p>
          If something here is wrong — a fact, a credit, a licence —{" "}
          <a href="mailto:theprojectdesk14@gmail.com">tell us</a>. We would rather fix it
          than defend it.
        </p>
      </div>
    </div>
  );
}
