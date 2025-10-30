"use client";
import dynamic from "next/dynamic";

// Client boundary allows ssr:false here
const HeroOrbit = dynamic(() => import("./HeroOrbit"), { ssr: false });

export default function HeroOrbitMount() {
  return <HeroOrbit mode="ambient" />;
}
