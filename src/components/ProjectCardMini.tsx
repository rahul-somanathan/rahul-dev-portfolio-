"use client";

import Link from "next/link";
import type { Project } from "@/data/types";

export default function ProjectCardMini({ p }: { p: Project }) {
  const kpis = p.impact.slice(0, 2);

  return (
    <Link
      href={`/work/${p.slug}`}
      className="group rounded-2xl border border-white/10 bg-card p-4 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20"
      aria-label={`${p.title} case study`}
    >
      <div className="text-xs text-muted mb-1">{p.tags.slice(0,2).join(" • ")}</div>
      <h3 className="text-base font-medium leading-snug">{p.title}</h3>
      <p className="text-xs text-muted mt-1 line-clamp-2">{p.summary}</p>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {kpis.map((k, i) => (
          <div key={i} className="rounded-lg border border-white/10 bg-bg/60 p-2">
            <div className="text-[10px] text-muted">{k.label}</div>
            <div className="text-sm">{k.value}</div>
          </div>
        ))}
      </div>

      <div className="mt-3 text-[11px] text-muted">
        View case →
      </div>
    </Link>
  );
}
