export default function DiagramPane({ caption }: { caption?: string }) {
  return (
    <figure className="rounded-2xl border border-white/10 bg-card p-6">
      <div className="aspect-[16/9] rounded-xl bg-black/20 grid place-items-center">
        <span className="text-sm text-muted">Architecture sketch placeholder</span>
      </div>
      {caption ? <figcaption className="text-xs text-muted mt-2">{caption}</figcaption> : null}
    </figure>
  );
}
