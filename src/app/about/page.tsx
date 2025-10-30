import profile from "@/data/profile.json";
import principles from "@/data/principles.json";
import Principles from "@/components/about/Principles";
import Timeline from "@/components/about/Timeline";

export const metadata = {
  title: "About — Rahul",
  description: "Philosophy, approach, and career arc.",
};

export default function About() {
  const p = profile as any;
  return (
    <section className="container py-16 max-w-3xl">
      <p className="text-sm text-muted">About</p>
      <h1 className="text-3xl md:text-5xl font-medium leading-tight mt-1">
        Systems thinker. Builder of calm, reliable software.
      </h1>
      <p className="text-muted mt-4">{p.origin}</p>

      <div className="mt-10">
        <h2 className="text-xl md:text-2xl font-medium">Philosophy</h2>
        <ul className="mt-3 list-disc pl-5 space-y-2">
          {p.philosophy.map((x: string, i: number) => (<li key={i}>{x}</li>))}
        </ul>
      </div>

      <div className="mt-10">
        <h2 className="text-xl md:text-2xl font-medium">Principles</h2>
        <Principles items={principles as any} />
      </div>

      <div className="mt-10">
        <h2 className="text-xl md:text-2xl font-medium">How I work</h2>
        <ul className="mt-3 list-disc pl-5 space-y-2">
          {p.operating_system.map((x: string, i: number) => (<li key={i}>{x}</li>))}
        </ul>
      </div>

      <div className="mt-12">
        <h2 className="text-xl md:text-2xl font-medium">Timeline</h2>
        <Timeline items={p.timeline} />
      </div>
    </section>
  );
}
