"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { usePalette } from "@/features/palette/PaletteProvider";

function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = pathname === href || (href !== "/" && pathname.startsWith(href));
  return (
    <Link
      href={href}
      className={[
        "px-2 py-1 rounded-md transition",
        active ? "bg-card text-fg" : "text-muted hover:text-fg hover:bg-card/60"
      ].join(" ")}
      aria-current={active ? "page" : undefined}
    >
      {label}
    </Link>
  );
}

export default function Navbar() {
  const { setOpen } = usePalette();
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-bg/60 bg-bg/80 border-b border-white/5">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:m-2 focus:px-3 focus:py-2 focus:bg-card rounded">
        Skip to content
      </a>
      <nav className="container flex h-14 items-center justify-between">
        <Link href="/" className="font-medium tracking-tight">
          <span className="text-fg">Rahul</span>
          <span className="text-muted">.dev</span>
        </Link>
        <div className="flex items-center gap-1">
          {site.links.map(l => (
            <NavLink key={l.href} {...l} />
          ))}
          <a
            href="/docs/resume.pdf"
            target="_blank" rel="noopener noreferrer"
            className="hidden sm:inline-flex text-sm px-2 py-1 rounded-md text-muted hover:text-fg hover:bg-card/60 transition"
          >
            Résumé
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="ml-1 text-xs px-2 py-1 rounded-md border border-white/10 hover:bg-card/60 text-muted hover:text-fg transition"
            aria-label="Open Command Palette"
            title="Open Command Palette"
          >
            ⌘K
          </button>
        </div>
      </nav>
    </header>
  );
}
