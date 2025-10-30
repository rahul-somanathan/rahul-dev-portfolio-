"use client";
import * as React from "react";
import { usePathname, useRouter } from "next/navigation";

/**
 * Compact orbit breadcrumb:
 * - Three anchors on a small ring: Home, Work, Current
 * - Reads the current path; the last segment becomes "Current"
 * - Minimal SVG, no canvas
 */
export default function OrbitBreadcrumb() {
  const router = useRouter();
  const pathname = usePathname() || "/";
  const segs = pathname.split("/").filter(Boolean); // e.g., ["work","tax-modernization-azure"]
  const current = segs[segs.length - 1] ?? "";
  const currentLabel = current
    .replace(/-/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase())
    || "Home";

  const items: { id: string; label: string; href?: string }[] = [
    { id: "home", label: "Home", href: "/" },
    { id: "work", label: "Work", href: "/work" },
    { id: "current", label: currentLabel },
  ];

  const size = 140;     // svg box
  const cx = size / 2;
  const cy = size / 2;
  const R  = 40;        // ring radius
  const ellipse = 0.9;  // slight squish for flavor
  const TAU = Math.PI * 2;

  const ticks = [0, 4, 8];      // positions on a 12-tick ring
  const t2ang = (t: number) => (t / 12) * TAU - Math.PI / 2; // start at top

  function go(href?: string) {
    if (!href) return;
    router.push(href);
  }

  return (
    <div className="relative w-full grid place-items-center py-3">
      <svg width={size} height={64} viewBox={`0 0 ${size} 64`} className="overflow-visible">
        {/* ring */}
        <g transform={`translate(${cx},32)`}>
          <ellipse
            cx={0}
            cy={0}
            rx={R}
            ry={R * ellipse}
            fill="none"
            stroke="rgba(205,214,236,0.22)"
            strokeWidth={1}
          />
          {/* anchors */}
          {items.map((it, i) => {
            const ang = t2ang(ticks[i]);
            const x = Math.cos(ang) * R;
            const y = Math.sin(ang) * R * ellipse;
            const clickable = Boolean(it.href);
            return (
              <g key={it.id} transform={`translate(${x},${y})`}>
                <circle
                  r={clickable ? 4 : 5}
                  fill={clickable ? "rgba(235,240,255,0.9)" : "rgba(235,240,255,0.65)"}
                  stroke="rgba(235,240,255,0.45)"
                  strokeWidth={1}
                  className={clickable ? "cursor-pointer" : ""}
                  onClick={() => go(it.href)}
                />
                <text
                  x={10}
                  y={-6}
                  style={{
                    fill: "rgba(235,240,255,0.85)",
                    fontSize: 12,
                    fontWeight: 450,
                    letterSpacing: "0.01em",
                  }}
                >
                  {it.label}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
