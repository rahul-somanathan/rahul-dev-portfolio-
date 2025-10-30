"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { usePalette } from "@/features/palette/PaletteProvider";
import { useState } from "react";
import { cn } from "@/lib/utils";

function NavLink({ href, label, onClick }: { href: string; label: string; onClick?: () => void }) {
  const pathname = usePathname();
  const active = pathname === href || (href !== "/" && pathname.startsWith(href));
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "px-3 py-2 rounded-md transition text-sm md:text-base",
        active ? "bg-card text-fg" : "text-muted hover:text-fg hover:bg-card/60"
      )}
      aria-current={active ? "page" : undefined}
    >
      {label}
    </Link>
  );
}

export default function Navbar() {
  const { setOpen: setPaletteOpen } = usePalette();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 left-0 right-0 backdrop-blur supports-[backdrop-filter]:bg-bg/60 bg-bg/80 border-b border-white/5">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:m-2 focus:px-3 focus:py-2 focus:bg-card rounded">
        Skip to content
      </a>

      {/* Full-bleed bar with symmetric padding on both edges */}
      <nav className="w-full px-4 sm:px-6 md:px-8 lg:px-12 flex h-14 items-center justify-between">
        {/* Brand (stays pinned left with same left padding as content sections) */}
        <Link href="/" className="font-medium tracking-tight text-base md:text-lg" onClick={closeMenu}>
          <span className="text-fg">Rahul</span>
          <span className="text-muted">.dev</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {site.links.map((l) => (
            <NavLink key={l.href} {...l} />
          ))}
          <a
            href="/docs/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex text-sm px-3 py-2 rounded-md text-muted hover:text-fg hover:bg-card/60 transition"
          >
            Résumé
          </a>
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="ml-1 text-xs px-3 py-2 rounded-md border border-white/10 hover:bg-card/60 text-muted hover:text-fg transition"
            aria-label="Open Command Palette"
            title="Open Command Palette"
          >
            ⌘K
          </button>
        </div>

        {/* Mobile hamburger (right) */}
        <div className="md:hidden">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md px-3 py-2 text-sm text-muted hover:text-fg hover:bg-card/60 border border-white/10 transition"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            ☰
          </button>
        </div>
      </nav>

      {/* Mobile panel (matches nav padding so edges align) */}
      <div
        id="mobile-menu"
        className={cn(
          "md:hidden border-t border-white/5 bg-bg/95 backdrop-blur",
          menuOpen ? "block" : "hidden"
        )}
      >
        <div className="px-4 sm:px-6 md:px-8 lg:px-12 py-3 flex flex-col gap-1">
          {site.links.map((l) => (
            <NavLink key={l.href} {...l} onClick={closeMenu} />
          ))}
          <a
            href="/docs/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm px-3 py-2 rounded-md text-muted hover:text-fg hover:bg-card/60 transition"
            onClick={closeMenu}
          >
            Résumé
          </a>
          <button
            type="button"
            onClick={() => { setPaletteOpen(true); closeMenu(); }}
            className="text-xs px-3 py-2 rounded-md border border-white/10 hover:bg-card/60 text-muted hover:text-fg transition"
            aria-label="Open Command Palette"
            title="Open Command Palette"
          >
            ⌘K
          </button>
        </div>
      </div>
    </header>
  );
}
