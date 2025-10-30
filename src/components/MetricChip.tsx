"use client";
import { motion, useReducedMotion } from "framer-motion";

export default function MetricChip({ label, value }: { label: string; value: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className="rounded-xl border border-white/10 bg-card px-3 py-2"
      initial={reduced ? false : { y: 6 }}
      whileInView={reduced ? {} : { y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <div className="text-[11px] text-muted">{label}</div>
      <div className="text-sm">{value}</div>
    </motion.div>
  );
}
