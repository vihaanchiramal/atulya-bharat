import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Logo from "../components/Logo";
import Nav from "../components/Nav";
import { library } from "../lib/content";

export const metadata: Metadata = {
  title: { default: "Atulya Bharat — a knowledge library of India", template: "%s — Atulya Bharat" },
  description:
    "1,586 entries on India's food, crafts, music, monuments, science and history, " +
    "written to be read rather than skimmed, with sources attached.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const sections = library().sections.map(s => ({ number: s.number, slug: s.slug }));

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <header className="masthead">
          <div className="wrap">
            <a className="brand" href="/">
              <Logo size={32} />
              <span className="words">Atulya <em>Bharat</em></span>
            </a>
            <span className="spacer" />
            <Nav sections={sections} />
          </div>
        </header>

        <main>{children}</main>

        <footer className="site">
          <div className="wrap">
            <div className="cols">
              <div>
                <h4>Atulya Bharat</h4>
                <p className="about">
                  A knowledge library of India — 1,586 entries on what it eats, weaves,
                  builds, sings and remembers. Written to be read, sourced, and honest
                  about what is not known.
                </p>
              </div>
              <div>
                <h4>Browse</h4>
                <ul>
                  <li><a href="/collections/">All collections</a></li>
                  <li><a href="/a-z/">A to Z</a></li>
                  <li><a href="/states/">By state</a></li>
                  <li><a href="/search/">Search</a></li>
                </ul>
              </div>
              <div>
                <h4>About</h4>
                <ul>
                  <li><a href="/about/">About this library</a></li>
                  <li><a href="/credits/">Picture credits</a></li>
                  <li><a href="/licence/">Licence &amp; reuse</a></li>
                </ul>
              </div>
              <div>
                <h4>Contact us</h4>
                <ul>
                  <li><a href="mailto:theprojectdesk14@gmail.com">theprojectdesk14@gmail.com</a></li>
                  <li style={{ color: "var(--muted)", fontSize: 13.5 }}>
                    Corrections welcome — a wrong fact or a wrong credit, tell us and we
                    will fix it.
                  </li>
                </ul>
              </div>
            </div>
            <div className="legal">
              <span>Text licensed CC BY-SA 4.0.</span>
              <span>Pictures remain under their own licences.</span>
              {/* Editor sign-in lands here when the Firebase side is built. */}
              <span className="loginslot"><button disabled title="Not yet available">Log in</button></span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
