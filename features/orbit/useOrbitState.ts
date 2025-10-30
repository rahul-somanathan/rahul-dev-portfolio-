"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { OrbitAnchor } from "./orbit.config";

type OrbitState = "idle" | "hint" | "focus";

export function useOrbitState() {
  const [state, setState] = useState<OrbitState>("idle");
  const router = useRouter();

  function onHover(anchor?: OrbitAnchor) {
    if (anchor && state === "idle") setState("hint");
    if (!anchor && state === "hint") setState("idle");
  }

  function onClick(anchor: OrbitAnchor) {
    if (anchor.action === "palette") {
      // Expose a custom event your command palette listens for.
      window.dispatchEvent(new CustomEvent("open-command-palette"));
      setState("focus");
      return;
    }
    if (anchor.href) {
      router.push(anchor.href);
      setState("focus");
    }
  }

  return { state, onHover, onClick };
}
