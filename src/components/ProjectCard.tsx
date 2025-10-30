import Link from "next/link";
import type { Project } from "@/data/types";

function Tag({ t }: { t: string }) {
  return (
    <span className="text-xs rounded-full border border-white/10 bg-card/60 px-2 py-1 text-muted">
      {t}
    </span>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-xs text-muted">{label}</span>
      <span className="text-sm">{value}</span>
    </div>
  );
}

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <Link
      href={`/work/${p.slug}`}
      className="group block rounded-2xl border border-white/10 bg-card p-5 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 transition"
    >
      <div className="flex flex-wrap gap-2 mb-3">
        {p.tags.slice(0, 3).map(tag => <Tag key={tag} t={tag} />)}
      </div>

      <h3 className="text-lg md:text-xl font-medium tracking-tight">{p.title}</h3>
      <p className="text-sm text-muted mt-1">{p.summary}</p>

      <div className="grid grid-cols-3 gap-4 mt-4">
        {p.impact.slice(0,3).map((kpi, i) => (
          <Metric key={i} label={kpi.label} value={kpi.value} />
        ))}
      </div>

      <div className="mt-4 text-xs text-muted">
        <span>{p.role}</span>
        <span className="mx-2">•</span>
        <span>{p.period.start}{p.period.end ? ` – ${p.period.end}` : " – present"}</span>
      </div>
    </Link>
  );
}
