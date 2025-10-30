import HomeHero from "@/components/HomeHero";
import MetricChip from "@/components/MetricChip";
import ProjectCardMini from "@/components/ProjectCardMini";
import { getProjects } from "@/lib/projects";
import Link from "next/link";
import BootGate from "@/components/BootGate";
// NOTE: AmbientOrbit removed

export const dynamic = "error"; // fully static home

function HomeContent() {
  const ps = getProjects();
  const first = ps[0];
  const signals = first?.impact?.slice(0, 3) ?? [
    { label: "Reliability", value: "99.9%+" },
    { label: "Scale", value: "1M+ users/yr" },
    { label: "Speed", value: "days → hours" },
  ];

  return (
    <main className="min-h-screen w-full py-14 relative">
      {/* Mission Control Hero (single source of truth) */}
      <HomeHero />

      {/* METRICS */}
      <section className="w-full px-4 sm:px-6 md:px-8 lg:px-12 mt-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {signals.map((s, i) => (
            <MetricChip key={i} label={s.label} value={s.value} />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="/docs/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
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
      </section>

      {/* FEATURED WORK */}
      <section className="w-full px-4 sm:px-6 md:px-8 lg:px-12 mt-10">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl md:text-2xl font-medium">Featured Work</h2>
          <Link href="/work" className="text-sm text-muted hover:text-fg">
            See all →
          </Link>
        </div>
        <div className="mt-4 grid md:grid-cols-3 gap-4 md:gap-6">
          {ps.slice(0, 3).map((p) => (
            <ProjectCardMini key={p.slug} p={p} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default function Home() {
  return (
    <>
      {/* Removed <AmbientOrbit /> to avoid duplicate background */}
      <BootGate />
      <HomeContent />
    </>
  );
}
