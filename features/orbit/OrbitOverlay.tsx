"use client";
import * as React from "react";
import type { OrbitAnchor } from "./orbit.config";

export function OrbitOverlay({
  positions,
  anchors,
  onClick,
  onHover,
}: {
  positions: Record<string, { x: number; y: number; ring: number }>;
  anchors: OrbitAnchor[];
  onClick: (a: OrbitAnchor) => void;
  onHover?: (a?: OrbitAnchor) => void;
}) {
  return (
    <svg className="absolute inset-0 pointer-events-none" aria-hidden>
      {anchors.map((a) => {
        const p = positions[a.id];
        if (!p) return null;
        const label = a.kpi ? a.kpi.value : a.label;

        // label offset: push text slightly along the tangent (varies by ring)
        const offset = 12 + p.ring * 6;
        return (
          <g
            key={a.id}
            transform={`translate(${p.x},${p.y})`}
            className="pointer-events-auto"
            onMouseEnter={() => onHover?.(a)}
            onMouseLeave={() => onHover?.()}
            onClick={() => onClick(a)}
            style={{ cursor: "pointer" }}
          >
            <circle r={16} fill="transparent" />
            <text
              x={offset}
              y={-6}
              className="select-none"
              style={{
                fill: "rgba(235,240,255,0.85)",
                fontSize: 12,
                fontWeight: 450,
                letterSpacing: "0.01em",
              }}
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
