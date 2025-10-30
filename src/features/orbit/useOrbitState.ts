"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import type { OrbitAnchor } from "./orbit.config";
import { setNavIntent } from "@/features/transition/navIntent";

type OrbitState = "idle" | "hint" | "focus";

export type UseOrbitState = {
  state: OrbitState;
  onHover: (a?: OrbitAnchor) => void;
  onClick: (a: OrbitAnchor) => void;
};

export function useOrbitState(): UseOrbitState {
  const [state, setState] = useState<OrbitState>("idle");
  const router = useRouter();

  const onHover = useCallback((a?: OrbitAnchor) => {
    setState((s) => {
      if (a && s === "idle") return "hint";
      if (!a && s === "hint") return "idle";
      return s;
    });
  }, []);

  const onClick = useCallback(
    (a: OrbitAnchor) => {
      if (a.action === "palette") {
        window.dispatchEvent(new CustomEvent("open-command-palette"));
        setState("focus");
        return;
      }
      if (a.href) {
        // mark source so the destination can play the contract overlay
        setNavIntent({ from: "hero", anchorId: a.id });
        router.push(a.href);
        setState("focus");
      }
    },
    [router]
  );

  return { state, onHover, onClick };
}

// also export as default to avoid import mismatches
export default useOrbitState;
