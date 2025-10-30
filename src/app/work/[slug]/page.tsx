import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/projects";
import data from "@/data/projects.json";
import CaseHeader from "@/components/case/CaseHeader";
import Section from "@/components/case/Section";
import Bullets from "@/components/case/Bullets";
import Keyline from "@/components/case/Keyline";
import DiagramPane from "@/components/case/DiagramPane";

export function generateStaticParams() {
  return (data as Array<{ slug: string }>).map(p => ({ slug: p.slug }));
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProjectBySlug(slug);
  if (!p) return notFound();

  return (
    <article className="container py-16">
      <CaseHeader p={p} />
      <Keyline />

      <Section title="Situation" intro="What we were solving and why it mattered.">
        <p className="text-sm md:text-base">{p.problem}</p>
      </Section>

      {p.constraints?.length && (
        <Section title="Constraints" intro="Forces and limits that shaped the solution.">
          <Bullets items={p.constraints} />
        </Section>
      )}

      <Section title="Architecture">
        <DiagramPane caption="High-level system view" />
      </Section>

      <Section title="Decisions" intro="Key choices and trade-offs.">
        <Bullets items={p.approach} />
      </Section>

      <Section title="Impact" intro="Observable outcomes and metrics.">
        <ul className="list-none space-y-2">
          {p.impact.map((i, idx) => (
            <li key={idx} className="text-sm md:text-base">
              <strong>{i.label}:</strong> {i.value}
            </li>
          ))}
        </ul>
      </Section>

      {p.reflection && (
        <Section title="Reflection" intro="What I learned or would approach differently next time.">
          <p className="text-sm md:text-base">{p.reflection}</p>
        </Section>
      )}
    </article>
  );
}
