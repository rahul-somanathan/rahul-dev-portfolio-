"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { getNavIntent, clearNavIntent } from "./navIntent";

/**
 * A full-page, subtle contract/settle overlay that plays
 * ONLY if navigation originates from the Home hero.
 */
export default function RouteTransitionOverlay() {
  const reduced = useReducedMotion();
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const intent = getNavIntent();
    if (intent?.from === "hero") {
      setPlay(true);
      clearNavIntent();
      const t = setTimeout(() => setPlay(false), 700);
      return () => clearTimeout(t);
    }
  }, []);

  if (!play || reduced) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.12, y: 18 }}
      animate={{ opacity: 0, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="pointer-events-none fixed inset-0 z-[60]"
      aria-hidden
    >
      {/* soft vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.45)_70%,rgba(0,0,0,0.6)_100%)]" />
      {/* sweep accent */}
      <motion.div
        initial={{ opacity: 0, x: "-10%" }}
        animate={{ opacity: 1, x: "110%" }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="absolute top-1/3 h-0.5 w-1/3 bg-white/20 blur-[2px]"
      />
    </motion.div>
  );
}
