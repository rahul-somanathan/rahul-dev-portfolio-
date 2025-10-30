export const metadata = {
  title: "Colophon — Rahul",
  description: "Build notes: architecture, performance, and design system.",
};

export default function Colophon() {
  return (
    <section className="container py-16 max-w-3xl">
      <h1 className="text-2xl md:text-4xl font-medium">Colophon</h1>
      <p className="text-muted mt-2">What this site is made of and why.</p>

      <div className="mt-8 space-y-6">
        <div>
          <h2 className="text-lg font-medium">Architecture</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>Next.js 15 App Router with React Server Components</li>
            <li>Static-first pages; data from typed JSON in <code>/src/data</code></li>
            <li>Edge OG images at <code>/api/og</code></li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-medium">Design System</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>Tailwind tokens via CSS variables (dark-first)</li>
            <li>Motion uses Framer with reduced-motion support</li>
            <li>Minimal orbit canvas in the hero</li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-medium">Performance</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>First-load JS budget & intentional code-splitting</li>
            <li>next/image for assets; SVG for diagrams</li>
            <li>No blocking third-party scripts</li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-medium">Acknowledgments</h2>
          <p className="text-sm">
            Inspired by calm computing and tools that stay out of the way.
          </p>
        </div>
      </div>
    </section>
  );
}
