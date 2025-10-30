'use client';
import HeroOrbitMount from "@/features/hero/HeroOrbitMount";

/** Full-viewport ambient orbit for HOME only */
export default function AmbientOrbit() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <HeroOrbitMount />
    </div>
  );
}
