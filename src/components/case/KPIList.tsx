import type { KPI } from "@/data/types";

export default function KPIList({ items }: { items: KPI[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {items.map((k, i) => (
        <div key={i} className="rounded-xl border border-white/10 bg-card p-4">
          <div className="text-xs text-muted">{k.label}</div>
          <div className="text-lg leading-tight">{k.value}</div>
          {k.context ? <div className="text-xs text-muted mt-1">{k.context}</div> : null}
        </div>
      ))}
    </div>
  );
}
