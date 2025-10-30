"use client";
import * as React from "react";
import HeroOrbit from "@/features/hero/HeroOrbit";
import { OrbitOverlay } from "@/features/orbit/OrbitOverlay";
import { ORBIT_ANCHORS } from "@/features/orbit/orbit.config";
import { useOrbitState } from "@/features/orbit/useOrbitState";

export default function HomeHero() {
  const [positions, setPositions] = React.useState<Record<string, { x: number; y: number; ring: number }>>({});
  const { onHover, onClick } = useOrbitState();

  return (
    <section className="relative min-h-[72vh] grid place-items-center overflow-hidden">
      <h1 className="z-10 text-balance text-4xl md:text-5xl font-medium text-white/95 px-6 text-center">
        I design reliable, human-centered systems — where clarity scales.
      </h1>

      <div className="absolute inset-0 -z-10">
        <HeroOrbit
          mode="ambient"
          ellipse={0.88}
          density={18}
          showGuides
          showNucleus
          anchors={ORBIT_ANCHORS.map(({ id, ring, slot }) => ({ id, ring, slot }))}
          ticksPerRing={12}
          onLayout={(pos) => setPositions(pos)}
        />
        <OrbitOverlay
          positions={positions}
          anchors={ORBIT_ANCHORS}
          onHover={onHover}
          onClick={onClick}
        />
      </div>
    </section>
  );
}
