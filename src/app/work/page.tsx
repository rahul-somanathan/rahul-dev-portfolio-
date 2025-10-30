import { getProjects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";

export const metadata = {
  title: "Work — Rahul",
  description: "A curated set of projects that balance scale, reliability, and clarity."
};

export default function Work() {
  const projects = getProjects();
  return (
    <section className="container py-16">
      <h1 className="text-2xl md:text-4xl font-medium">Work</h1>
      <p className="text-muted mt-2 max-w-2xl">
        A curated set of projects that balance scale, reliability, and clarity.
      </p>

      <div className="grid md:grid-cols-2 gap-4 md:gap-6 mt-8">
        {projects.map(p => <ProjectCard key={p.slug} p={p} />)}
      </div>
    </section>
  );
}
