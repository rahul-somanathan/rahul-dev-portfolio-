export default function DiagramPane({ src, caption }: { src?: string; caption?: string }) {
  return (
    <figure className="rounded-2xl border border-white/10 bg-card p-6">
      {src ? (
        // SVG: next/image not required; just set decoding/lazy
        <img
          src={src}
          alt={caption ?? "Architecture diagram"}
          className="w-full rounded-xl"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="aspect-[16/9] rounded-xl bg-black/20 grid place-items-center">
          <span className="text-sm text-muted">Architecture sketch placeholder</span>
        </div>
      )}
      {caption ? <figcaption className="text-xs text-muted mt-2">{caption}</figcaption> : null}
    </figure>
  );
}
