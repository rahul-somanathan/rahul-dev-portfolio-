"use client";

import type { Project } from "@/data/types";
import KPIList from "./KPIList";
import { motion, useReducedMotion } from "framer-motion";

export default function CaseHeader({ p }: { p: Project }) {
  const reduced = useReducedMotion();

  return (
    <>
      {/* Text breadcrumb — minimal, premium */}
      <nav aria-label="Breadcrumb" className="mb-3 text-sm text-muted">
        <a href="/" className="hover:text-fg transition">
          Home
        </a>
        <span className="mx-2">/</span>
        <a href="/work" className="hover:text-fg transition">
          Work
        </a>
        <span className="mx-2">/</span>
        <span className="text-fg/80">{p.title}</span>
      </nav>
      <header>
        <p className="text-sm text-muted">Case Study</p>
        <h1 className="text-2xl md:text-4xl font-medium mt-1">{p.title}</h1>
        <p className="text-muted mt-3 max-w-2xl">{p.summary}</p>

        <motion.div
          className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted"
          initial={false}
          whileInView={reduced ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          style={
            reduced ? undefined : { opacity: 1, transform: "translateY(0)" }
          }
        >
          <span className="rounded-full border border-white/10 bg-card px-2 py-1">
            {p.role}
          </span>
          <span>•</span>
          <span>
            {p.period.start}
            {p.period.end ? ` – ${p.period.end}` : " – present"}
          </span>
          <span>•</span>
          <span>{p.stack.join(", ")}</span>
        </motion.div>

        {p.impact?.length ? (
          <motion.div
            className="mt-6"
            initial={false}
            whileInView={reduced ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.05 }}
            style={
              reduced ? undefined : { opacity: 1, transform: "translateY(0)" }
            }
          >
            <KPIList items={p.impact} />
          </motion.div>
        ) : null}
      </header>
    </>
  );
}
