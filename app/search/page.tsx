"use client";

import { useEffect, useRef } from "react";

/**
 * Pagefind, not a client-side index of the whole corpus.
 *
 * 941,000 words as a downloadable index would be several megabytes before the
 * first keystroke, which is no use on a phone. Pagefind builds its index after
 * the static export and splits it into fragments, so a search pulls down only
 * the pieces it needs.
 *
 * Only entry pages are indexed (they carry data-pagefind-body), and the entry
 * name is weighted ten times the body, so searching "Mysore" returns Mysore Pak
 * and the Mysore Palace before the two hundred entries that merely mention it.
 */
declare global {
  interface Window { PagefindUI?: new (opts: Record<string, unknown>) => unknown }
}

export default function Search() {
  const mounted = useRef(false);

  useEffect(() => {
    if (mounted.current) return;
    mounted.current = true;

    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "/pagefind/pagefind-ui.css";
    document.head.appendChild(css);

    const js = document.createElement("script");
    js.src = "/pagefind/pagefind-ui.js";
    js.onload = () => {
      if (!window.PagefindUI) return;
      new window.PagefindUI({
        element: "#pagefind",
        showSubResults: true,
        showImages: false,
        pageSize: 12,
        translations: {
          placeholder: "Search 1,586 entries…",
          zero_results: "Nothing for [SEARCH_TERM]. Try a shorter word.",
        },
      });
    };
    document.body.appendChild(js);
  }, []);

  return (
    <div className="wrap narrow page">
      <h1 className="title">Search</h1>
      <p className="summary">
        Across every entry — the full text, not just the titles. Entry names rank
        above passing mentions.
      </p>
      <div className="searchbox"><div id="pagefind" /></div>
      <noscript>
        <p style={{ color: "var(--muted)" }}>
          Search needs JavaScript. The <a href="/a-z/">A-to-Z index</a> and the{" "}
          <a href="/collections/">collections</a> work without it.
        </p>
      </noscript>
    </div>
  );
}
