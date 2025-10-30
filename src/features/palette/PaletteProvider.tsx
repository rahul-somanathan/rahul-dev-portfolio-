"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import Fuse from "fuse.js";
import projectsData from "@/data/projects.json";
import type { Project } from "@/data/types";
import { site } from "@/lib/site";
import { usePathname, useRouter } from "next/navigation";

type Item =
  | { type: "project"; title: string; subtitle?: string; href: string; tags?: string[] }
  | { type: "nav"; title: string; href: string };

type Ctx = {
  open: boolean;
  setOpen: (v: boolean) => void;
  query: string;
  setQuery: (q: string) => void;
  results: Item[];
  onSelect: (item: Item) => void;
};

const PaletteCtx = createContext<Ctx | null>(null);

export function usePalette() {
  const ctx = useContext(PaletteCtx);
  if (!ctx) throw new Error("PaletteProvider missing");
  return ctx;
}

export default function PaletteProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  // Build searchable items (projects + nav links)
  const items = useMemo<Item[]>(() => {
    const projects = (projectsData as Project[]).map(p => ({
      type: "project" as const,
      title: p.title,
      subtitle: p.summary,
      href: `/work/${p.slug}`,
      tags: p.tags,
    }));
    const nav: Item[] = site.links.map(l => ({ type: "nav", title: l.label, href: l.href }));
    return [...projects, ...nav];
  }, []);

  const fuse = useMemo(() => {
    return new Fuse(items, {
      keys: [
        "title",
        "subtitle",
        "tags",
      ],
      threshold: 0.35,
      ignoreLocation: true,
      includeScore: true,
    });
  }, [items]);

  const results = useMemo<Item[]>(() => {
    if (!query.trim()) return items.slice(0, 7);
    return fuse.search(query).slice(0, 10).map(r => r.item);
  }, [query, fuse, items]);

  // Open/close with keyboard: Cmd/Ctrl+K
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(v => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Close on route change
  useEffect(() => {
    setOpen(false);
    setQuery("");
  }, [pathname]);

  function onSelect(item: Item) {
    router.push(item.href);
  }

  return (
    <PaletteCtx.Provider value={{ open, setOpen, query, setQuery, results, onSelect }}>
      {children}
    </PaletteCtx.Provider>
  );
}
