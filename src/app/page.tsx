export default function Home() {
  return (
    <main className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="max-w-3xl text-center">
        <p className="text-sm uppercase tracking-widest text-[var(--fg-dim)]">Rahul Somanathan</p>
        <h1 className="mt-3 text-4xl md:text-6xl font-medium leading-tight">
          I design calm, scalable systems — with just enough intelligence.
        </h1>
        <p className="mt-4 text-[var(--fg-dim)]">
          Senior Software Engineer exploring systems, interfaces, and the art of balance.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <a
            href="/projects"
            className="rounded-lg bg-[var(--fg)] text-[var(--bg)] px-5 py-3 text-sm font-medium hover:opacity-90 transition"
          >
            View Projects
          </a>
          <a
            href="/lab"
            className="rounded-lg border border-[var(--line)] px-5 py-3 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-elev)] transition"
          >
            Enter the Lab
          </a>
        </div>
      </div>
    </main>
  );
}
