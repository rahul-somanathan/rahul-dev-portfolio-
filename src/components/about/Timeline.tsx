type Item = { period: string; role: string; org: string; highlights: string[] };
export default function Timeline({ items }: { items: Item[] }) {
  return (
    <ol className="relative mt-8 border-l border-white/10 pl-6 space-y-8">
      {items.map((t, i) => (
        <li key={i} className="relative">
          <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-accent/80 border border-white/20" />
          <h3 className="text-base md:text-lg font-medium">{t.role} — <span className="text-muted">{t.org}</span></h3>
          <div className="text-xs text-muted">{t.period}</div>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            {t.highlights.map((h, idx) => (<li key={idx} className="text-sm">{h}</li>))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
