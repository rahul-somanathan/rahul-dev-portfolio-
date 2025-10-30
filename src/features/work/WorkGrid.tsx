"use client";

import { motion, useReducedMotion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import type { Project } from "@/data/types";

export default function WorkGrid({ projects }: { projects: Project[] }) {
  const reduced = useReducedMotion();

  // Proper variants: only define when not reduced
  const containerVariants = {
    animate: {
      transition: { staggerChildren: 0.05 },
    },
  };

  return (
    <motion.div
      className="grid md:grid-cols-2 gap-4 md:gap-6 mt-8"
      initial={false}
      animate={reduced ? undefined : "animate"}
      variants={reduced ? undefined : containerVariants}
    >
      {projects.map((p) => (
        <motion.div
          key={p.slug}
          // Child uses transform-only nudge; no opacity (avoids blank-first-paint)
          initial={reduced ? false : { y: 6 }}
          animate={reduced ? {} : { y: 0 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
        >
          <ProjectCard p={p} />
        </motion.div>
      ))}
    </motion.div>
  );
}
