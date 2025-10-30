"use client";
import * as React from "react";
import { motion, useMotionValue, useTransform, useReducedMotion } from "framer-motion";
import HeroOrbit from "@/features/hero/HeroOrbit";
import { OrbitOverlay } from "@/features/orbit/OrbitOverlay";
import { ORBIT_ANCHORS } from "@/features/orbit/orbit.config";
import { useOrbitState } from "@/features/orbit/useOrbitState";

export default function HomeHero() {
  const [positions, setPositions] = React.useState<Record<string, { x: number; y: number; ring: number }>>({});
  const { onHover, onClick } = useOrbitState();
  const reduced = useReducedMotion();

  // micro-parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tx = useTransform(mx, [-1, 1], reduced ? [0, 0] : [-6, 6]);   // orbit drift X
  const ty = useTransform(my, [-1, 1], reduced ? [0, 0] : [-4, 4]);   // orbit drift Y
  const hx = useTransform(mx, [-1, 1], reduced ? [0, 0] : [-2, 2]);   // headline drift X
  const hy = useTransform(my, [-1, 1], reduced ? [0, 0] : [-1, 1]);   // headline drift Y

  function handleMove(e: React.MouseEvent) {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mx.set((x - 0.5) * 2); // -1..1
    my.set((y - 0.5) * 2);
  }

  return (
    <section
      className="relative w-full min-h-[70vh] md:min-h-[72vh] lg:min-h-[78vh] overflow-hidden"
      onMouseMove={handleMove}
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-6 px-4 sm:px-6 md:px-8 lg:px-12 pt-10 lg:pt-16 items-center">
        {/* LEFT: headline + sub */}
        <motion.div
          style={{ x: hx, y: hy }}
          className="lg:col-span-6 z-10"
        >
          <p className="text-sm text-muted mb-3">Portfolio / Mission Control</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl leading-tight font-medium text-balance">
            I design reliable, human-centered systems — where clarity scales.
          </h1>
          <p className="text-sm sm:text-base text-muted mt-4 max-w-xl">
            Distributed systems, AI automation, and thoughtful UX — engineered to feel calm and inevitable.
          </p>

          {/* primary CTAs (kept light) */}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="/docs/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-xl border border-white/10 bg-card px-4 py-2 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 transition"
            >
              View Résumé
            </a>
            <a
              href="/contact"
              className="inline-flex items-center rounded-xl border border-white/10 bg-bg px-4 py-2 hover:bg-card/60 transition"
            >
              Contact
            </a>
          </div>
        </motion.div>

        {/* RIGHT: orbit console */}
        <motion.div
          style={{ x: tx, y: ty }}
          className="lg:col-span-6 relative aspect-[1.1] lg:aspect-[1.2] xl:aspect-[1.3] pointer-events-none"
        >
          {/* Canvas sits behind; overlay handles clicks */}
          <div className="absolute inset-0 pointer-events-none">
            <HeroOrbit
              mode="ambient"
              ellipse={0.9}
              density={18}
              showGuides
              showNucleus
              anchors={ORBIT_ANCHORS.map(({ id, ring, slot }) => ({ id, ring, slot }))}
              ticksPerRing={12}
              onLayout={(pos) => setPositions(pos)}
            />
          </div>

          {/* Overlay: clickable labels */}
          <div className="absolute inset-0 pointer-events-auto">
            <OrbitOverlay
              positions={positions}
              anchors={ORBIT_ANCHORS}
              onHover={onHover}
              onClick={onClick}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
