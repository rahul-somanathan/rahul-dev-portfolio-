"use client";
import type { KPI } from "@/data/types";
import { motion, useReducedMotion } from "framer-motion";

export default function KPIList({ items }: { items: KPI[] }) {
  const reduced = useReducedMotion();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {items.map((k, i) => (
        <motion.div
          key={i}
          className="rounded-xl border border-white/10 bg-card p-4"
          initial={reduced ? false : { y: 6 }}
          whileInView={reduced ? {} : { y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.28, ease: "easeOut", delay: i * 0.03 }}
        >
          <div className="text-xs text-muted">{k.label}</div>
          <div className="text-lg leading-tight">{k.value}</div>
          {k.context ? <div className="text-xs text-muted mt-1">{k.context}</div> : null}
        </motion.div>
      ))}
    </div>
  );
}
