import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/projects";
import data from "@/data/projects.json";

export function generateStaticParams() {
  return (data as Array<{ slug: string }>).map(p => ({ slug: p.slug }));
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params; // <-- await the Promise
  const project = getProjectBySlug(slug);
  if (!project) return notFound();

  return (
    <article className="container py-16">
      <p className="text-sm text-muted">Case Study</p>
      <h1 className="text-2xl md:text-4xl font-medium mt-1">{project.title}</h1>
      <p className="text-muted mt-3 max-w-2xl">{project.summary}</p>

      <div className="mt-8 text-muted">
        <p><strong>Role:</strong> {project.role}</p>
        <p><strong>Period:</strong> {project.period.start}{project.period.end ? ` – ${project.period.end}` : " – present"}</p>
        <p><strong>Stack:</strong> {project.stack.join(", ")}</p>
      </div>
      <p className="mt-10">Full narrative coming next step…</p>
    </article>
  );
}