"use client";

import { useEffect, useRef, useState } from "react";
import { usePalette } from "./PaletteProvider";
import { motion, useReducedMotion } from "framer-motion";

export default function CommandPalette() {
  const { open, setOpen, query, setQuery, results, onSelect } = usePalette();
  const inputRef = useRef<HTMLInputElement>(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (open) {
      // focus input on open
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  if (!open) return null;

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive(a => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive(a => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = results[active];
      if (item) onSelect(item);
    }
  }

  return (
    <div
      aria-modal
      role="dialog"
      className="fixed inset-0 z-[100] grid place-items-start md:place-items-center p-2"
      onClick={() => setOpen(false)}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <motion.div
        onClick={e => e.stopPropagation()}
        className="relative w-full md:w-[640px] rounded-2xl border border-white/10 bg-bg shadow-xl"
        initial={reduced ? false : { opacity: 0, y: 8 }}
        animate={reduced ? {} : { opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        <div className="border-b border-white/10 p-3">
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search projects or type a page…"
            className="w-full bg-transparent outline-none text-base placeholder:text-muted"
            aria-label="Command Palette"
          />
        </div>

        <ul className="max-h-[60vh] overflow-auto p-2">
          {results.length === 0 && (
            <li className="px-3 py-2 text-muted text-sm">No results</li>
          )}
          {results.map((r, i) => (
            <li key={r.href}>
              <button
                onClick={() => onSelect(r)}
                onMouseEnter={() => setActive(i)}
                className={[
                  "w-full text-left px-3 py-3 rounded-xl transition",
                  i === active ? "bg-card" : "hover:bg-card/60"
                ].join(" ")}
              >
                <div className="text-sm">
                  {r.title}
                  {r.type === "project" && r.subtitle ? (
                    <span className="block text-xs text-muted mt-0.5">{r.subtitle}</span>
                  ) : null}
                </div>
                <div className="mt-1 flex flex-wrap gap-1">
                  {r.type === "project" &&
                    (r.tags ?? []).slice(0, 4).map(t => (
                      <span key={t} className="text-[10px] rounded-full border border-white/10 bg-card/60 px-2 py-0.5 text-muted">
                        {t}
                      </span>
                    ))}
                </div>
              </button>
            </li>
          ))}
        </ul>

        <div className="border-t border-white/10 p-2 text-xs text-muted flex items-center justify-between">
          <span>Press <kbd className="px-1 py-0.5 bg-card/80 rounded">Esc</kbd> to close</span>
          <span><kbd className="px-1 py-0.5 bg-card/80 rounded">↑</kbd>/<kbd className="px-1 py-0.5 bg-card/80 rounded">↓</kbd> to navigate</span>
        </div>
      </motion.div>
    </div>
  );
}
