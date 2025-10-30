"use client";

import type { Project } from "@/data/types";
import KPIList from "./KPIList";
import { motion, useReducedMotion } from "framer-motion";

export default function CaseHeader({ p }: { p: Project }) {
  const reduced = useReducedMotion();

  return (
    <motion.header
      initial={reduced ? false : { opacity: 0, y: 6 }}
      whileInView={reduced ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <p className="text-sm text-muted">Case Study</p>
      <h1 className="text-2xl md:text-4xl font-medium mt-1">{p.title}</h1>
      <p className="text-muted mt-3 max-w-2xl">{p.summary}</p>

      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted">
        <span className="rounded-full border border-white/10 bg-card px-2 py-1">{p.role}</span>
        <span>•</span>
        <span>{p.period.start}{p.period.end ? ` – ${p.period.end}` : " – present"}</span>
        <span>•</span>
        <span>{p.stack.join(", ")}</span>
      </div>

      {p.impact?.length ? <div className="mt-6"><KPIList items={p.impact} /></div> : null}
    </motion.header>
  );
}
