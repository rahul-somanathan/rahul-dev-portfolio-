import MetricChip from "@/components/MetricChip";
import ProjectCardMini from "@/components/ProjectCardMini";
import { getProjects } from "@/lib/projects";
import Link from "next/link";
import HeroOrbitMount from "@/features/hero/HeroOrbitMount";
import BootGate from "@/components/BootGate";

export const dynamic = 'error'; // fully static home

function HomeContent() {
  const ps = getProjects();
  const first = ps[0];
  const signals = first?.impact?.slice(0,3) ?? [
    { label: "Reliability", value: "99.9%+" },
    { label: "Scale", value: "1M+ users/yr" },
    { label: "Speed", value: "days → hours" },
  ];

  return (
    <main className="min-h-screen container py-14">
      <div className="space-y-6">
        <p className="text-sm text-muted">Portfolio / Mission Control</p>
        <h1 className="text-3xl md:text-5xl font-medium leading-tight max-w-3xl">
          I design reliable, human-centered systems — where clarity scales.
        </h1>
        <p className="max-w-2xl text-muted">
          Calm precision. Cinematic motion. Narrative depth. This is the interface of an engineer’s mind.
        </p>

        <HeroOrbitMount />

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {signals.map((s, i) => (
            <MetricChip key={i} label={s.label} value={s.value} />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="/docs/resume.pdf"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center rounded-xl border border-white/10 bg-card px-4 py-2 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 transition"
          >
            View Résumé (PDF)
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-xl border border-white/10 bg-bg px-4 py-2 hover:bg-card/60 transition"
          >
            Contact
          </Link>
        </div>

        <section className="mt-10">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xl md:text-2xl font-medium">Featured Work</h2>
            <Link href="/work" className="text-sm text-muted hover:text-fg">See all →</Link>
          </div>
          <div className="mt-4 grid md:grid-cols-3 gap-4 md:gap-6">
            {ps.slice(0,3).map(p => <ProjectCardMini key={p.slug} p={p} />)}
          </div>
        </section>
      </div>
    </main>
  );
}

export default function Home() {
  // Server component rendering the page + client BootGate
  return (
    <>
      <BootGate />
      <HomeContent />
    </>
  );
}
