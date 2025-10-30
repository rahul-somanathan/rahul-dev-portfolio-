import { getProjects } from "@/lib/projects";
import WorkGrid from "@/features/work/WorkGrid";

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

      <WorkGrid projects={projects} />
    </section>
  );
}
