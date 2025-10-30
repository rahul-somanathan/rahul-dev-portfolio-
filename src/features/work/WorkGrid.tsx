"use client";

import { motion, useReducedMotion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import type { Project } from "@/data/types";

export default function WorkGrid({ projects }: { projects: Project[] }) {
  const reduced = useReducedMotion();

  // Transform-only animation (no opacity), so there is never a blank state.
  const container = reduced
    ? {}
    : {
        initial: { y: 0 },
        animate: {
          y: 0,
          transition: { staggerChildren: 0.05 },
        },
      };

  const item = reduced
    ? {}
    : {
        initial: { y: 0 },               // render-visible baseline
        animate: { y: 0 },               // parent controls children; we'll do a tiny nudge below
      };

  return (
    <motion.div
      className="grid md:grid-cols-2 gap-4 md:gap-6 mt-8"
      initial={false}
      animate={reduced ? undefined : "animate"}
      variants={container}
    >
      {projects.map((p, i) => (
        <motion.div
          key={p.slug}
          variants={item}
          // Tiny transform-only nudge using inline transition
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
