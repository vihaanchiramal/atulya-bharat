"use client";

import { useEffect, useRef, useState } from "react";
import { SECTIONS } from "../lib/sections";

/**
 * A real dropdown rather than a CSS :hover one, because hover does not exist
 * on a phone and this site expects plenty of phone traffic. Closes on Escape,
 * on outside click, and on navigation.
 */
export default function Nav({ sections }: { sections: { number: number; slug: string }[] }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const onClick = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <nav className="nav">
      <div className="menu" ref={box}>
        <button aria-expanded={open} aria-haspopup="true" onClick={() => setOpen(v => !v)}>
          Browse <i className="chev" aria-hidden="true" />
        </button>
        {open && (
          <div className="panel-menu" role="menu">
            {sections.map(s => {
              const m = SECTIONS[s.number];
              if (!m) return null;
              return (
                <a key={s.number} href={`/browse/${s.slug}/`} role="menuitem"
                   onClick={() => setOpen(false)}>
                  <span className="mi">
                    <span className="dot" style={{ background: m.colour }} />
                    {m.menu}
                  </span>
                  <span className="mb">{m.blurb}</span>
                </a>
              );
            })}
          </div>
        )}
      </div>
      <a href="/a-z/">Index</a>
      <a href="/search/">Search</a>
      <a href="/about/">About</a>
    </nav>
  );
}
