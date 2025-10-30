"use client";
import dynamic from "next/dynamic";

// Client boundary allows ssr:false here
const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });

export default function CommandPaletteMount() {
  return <CommandPalette />;
}
