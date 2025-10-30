"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Section({
  title,
  children,
  intro,
}: {
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.section
      className="mt-12"
      initial={reduced ? false : { opacity: 0, y: 8 }}
      whileInView={reduced ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <h2 className="text-xl md:text-2xl font-medium">{title}</h2>
      {intro ? <p className="text-muted mt-2 max-w-2xl">{intro}</p> : null}
      <div className="mt-4 space-y-3">{children}</div>
    </motion.section>
  );
}
