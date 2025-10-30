type P = { title: string; desc: string };
export default function Principles({ items }: { items: P[] }) {
  return (
    <div className="grid sm:grid-cols-2 gap-4 mt-6">
      {items.map((p, i) => (
        <div key={i} className="rounded-2xl border border-white/10 bg-card p-5">
          <div className="text-sm uppercase tracking-wide text-muted">{p.title}</div>
          <div className="mt-2 text-sm">{p.desc}</div>
        </div>
      ))}
    </div>
  );
}
