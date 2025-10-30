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
    <section className="mt-12">
      <h2 className="text-xl md:text-2xl font-medium">{title}</h2>
      {intro ? <p className="text-muted mt-2 max-w-2xl">{intro}</p> : null}

      <motion.div
        className="mt-4 space-y-3"
        initial={false}                                   /* visible on first paint */
        whileInView={reduced ? {} : { opacity: 1, y: 0 }}/* animate when scrolled into view */
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        style={reduced ? undefined : { opacity: 1, transform: "translateY(0)" }}
      >
        {children}
      </motion.div>
    </section>
  );
}
