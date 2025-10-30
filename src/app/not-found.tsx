import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container py-24 text-center">
      <h1 className="text-3xl md:text-5xl font-medium">Page not found</h1>
      <p className="text-muted mt-3">The route you’re looking for doesn’t exist.</p>
      <div className="mt-8 flex gap-3 justify-center">
        <Link href="/" className="rounded-xl border border-white/10 bg-card px-4 py-2 hover:bg-card/70">Go Home</Link>
        <Link href="/work" className="rounded-xl border border-white/10 bg-bg px-4 py-2 hover:bg-card/60">See Work</Link>
      </div>
    </section>
  );
}
