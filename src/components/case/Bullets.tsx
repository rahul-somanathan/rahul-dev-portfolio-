"use client";
import { motion, useReducedMotion } from "framer-motion";

export default function Bullets({ items }: { items: string[] }) {
  const reduced = useReducedMotion();
  return (
    <ul className="list-disc pl-5 space-y-2 marker:text-muted">
      {items.map((x, i) => (
        <motion.li
          key={i}
          className="text-sm md:text-base"
          initial={reduced ? false : { y: 4 }}
          whileInView={reduced ? {} : { y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.22, ease: "easeOut", delay: i * 0.02 }}
        >
          {x}
        </motion.li>
      ))}
    </ul>
  );
}
