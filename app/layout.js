import "./globals.css";

export const metadata = {
  title: { default: "Atulya Bharat", template: "%s — Atulya Bharat" },
  description:
    "A knowledge library of India: 1,586 entries on its food, crafts, music, " +
    "monuments, science and history, written to be read rather than skimmed.",
};

export default function RootLayout({ children }) {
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
            <a className="brand" href="/">Atulya <span>Bharat</span></a>
            <nav className="nav">
              <a href="/collections/">Collections</a>
              <a href="/states/">By state</a>
              <a href="/credits/">Credits</a>
              <a href="/licence/">Licence</a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site">
          <div className="wrap">
            <span>Atulya Bharat</span>
            <a href="/credits/">Picture credits</a>
            <a href="/licence/">Licence &amp; reuse</a>
            <span>Text CC BY-SA 4.0 &middot; pictures under their own licences</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
