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
    <svg className="absolute inset-0" aria-hidden>
      {anchors.map((a) => {
        const p = positions[a.id];
        if (!p) return null;

        const label = a.kpi ? a.kpi.value : a.label;
        const clickable = Boolean(a.href || a.action);
        const offset = 14 + p.ring * 6;

        return (
          <g
            key={a.id}
            transform={`translate(${p.x},${p.y})`}
            className={clickable ? "cursor-pointer" : ""}
            onMouseEnter={() => onHover?.(a)}
            onMouseLeave={() => onHover?.()}
            onClick={() => onClick(a)}
          >
            {/* anchor dot */}
            <circle
              r={clickable ? 4 : 5}
              fill={clickable ? "rgba(235,240,255,0.9)" : "rgba(235,240,255,0.7)"}
              stroke="rgba(235,240,255,0.45)"
              strokeWidth={1}
            />
            {/* pill label */}
            <g transform={`translate(${offset},-16)`}>
              <rect
                width={Math.max(44, label.length * 7.5)}
                height={22}
                rx={11}
                ry={11}
                fill="rgba(18,21,27,0.72)"
                stroke="rgba(235,240,255,0.12)"
                strokeWidth={1}
              />
              <text
                x={10}
                y={14}
                style={{
                  fill: "rgba(235,240,255,0.9)",
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: "0.01em",
                }}
              >
                {label}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
