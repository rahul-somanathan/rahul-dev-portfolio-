export const metadata = {
  title: "Uses — Rahul",
  description: "My everyday tools — hardware, dev stack, and workflows.",
};

export default function Uses() {
  return (
    <section className="container py-16 max-w-3xl">
      <h1 className="text-2xl md:text-4xl font-medium">Uses</h1>
      <p className="text-muted mt-2">The gear and stack I reach for daily.</p>

      <div className="mt-8 space-y-8">
        <div>
          <h2 className="text-lg font-medium">Hardware</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>MacBook Pro (M-series), 32GB RAM</li>
            <li>LG 27” 4K display</li>
            <li>Keychron mechanical keyboard</li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-medium">Editor & Terminal</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>VS Code + pnpm</li>
            <li>zsh, iTerm2, oh-my-zsh</li>
            <li>Prettier + ESLint</li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-medium">Web Stack</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>Next.js 15 (App Router), React Server Components</li>
            <li>TypeScript, Tailwind</li>
            <li>Framer Motion (motion as meaning)</li>
            <li>Fuse.js (client search), lucide-react (icons)</li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-medium">Ops & Observability</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>Vercel deploys</li>
            <li>Privacy-friendly analytics</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
