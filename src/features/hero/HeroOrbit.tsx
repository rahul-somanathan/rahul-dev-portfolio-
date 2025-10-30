"use client";
import { useEffect, useRef } from "react";

type AmbientNode = { angle: number; omega: number; ring: number; r: number };
export type HeroAnchor = { id: string; ring: number; slot: number };

export default function HeroOrbit({
  mode = "ambient",
  height = 280,
  ellipse = 0.88,
  density = 22,
  showGuides = true,
  showNucleus = true,
  anchors = [],
  ticksPerRing = 12,
  onLayout,
}: {
  mode?: "ambient" | "card";
  height?: number;
  ellipse?: number;
  density?: number;
  showGuides?: boolean;
  showNucleus?: boolean;
  anchors?: HeroAnchor[];
  ticksPerRing?: number;
  onLayout?: (pos: Record<string, { x: number; y: number; ring: number }>) => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    const MAX_DPR = 2;
    const DPR = Math.min(MAX_DPR, Math.max(1, window.devicePixelRatio || 1));

    const DOT_FILL = "rgba(205,214,236,0.55)";
    const DOT_STROKE = "rgba(205,214,236,0.8)";
    const GUIDE_COLOR = "rgba(205,214,236,0.22)";
    const NUCLEUS_FILL = "rgba(205,214,236,0.14)";
    const NUCLEUS_STK = "rgba(205,214,236,0.28)";

    const RINGS = 4;

    let raf = 0;
    let w = 0, h = 0;

    function resize() {
      const targetW = wrap.clientWidth || window.innerWidth;
      const targetH = mode === "ambient" ? wrap.clientHeight || window.innerHeight : height;
      w = (canvas.width = Math.max(1, Math.floor(targetW * DPR)));
      h = (canvas.height = Math.max(1, Math.floor(targetH * DPR)));
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }

    const nodes: AmbientNode[] = [];

    function rebuildNodes() {
      nodes.length = 0;
      const cssW = (w || 1) / DPR || wrap.offsetWidth || 1200;
      const cssH = (h || 1) / DPR || (mode === "ambient" ? wrap.clientHeight || 700 : height);
      const minDim = Math.min(cssW, cssH);

      const INNER = Math.max(92, minDim * 0.18);
      const OUTER = Math.max(minDim * 0.42, INNER + 120);

      const baseCount = Math.max(
        12,
        Math.round(density * Math.min(1.4, (wrap.offsetWidth || 1200) / 1200))
      );

      const perRing: number[] = [];
      for (let r = 0; r < RINGS; r++) {
        const t = r / (RINGS - 1 || 1);
        perRing.push(Math.max(3, Math.round(baseCount / RINGS + t * 2)));
      }

      for (let ring = 0; ring < RINGS; ring++) {
        const count = perRing[ring];
        for (let i = 0; i < count; i++) {
          const angle = (i / count) * Math.PI * 2 + Math.random() * (Math.PI / 28);
          const revSec = 60 + Math.random() * 45; // calm: 60–105s/rev
          const dir = Math.random() < 0.5 ? 1 : -1;
          const omega = (dir * (Math.PI * 2)) / revSec;
          nodes.push({ angle, omega, ring, r: 1.3 + Math.random() * 0.7 });
        }
      }
    }

    function ringRadiusFor(ring: number, cssW: number, cssH: number) {
      const minDim = Math.min(cssW, cssH);
      const INNER = Math.max(92, minDim * 0.18);
      const OUTER = Math.max(minDim * 0.42, INNER + 120);
      const t = ring / (RINGS - 1 || 1);
      return INNER + (OUTER - INNER) * t;
    }

    let lastLayoutKey = "";
    function emitLayout(positions: Record<string, { x: number; y: number; ring: number }>) {
      if (!onLayout) return;
      const ids = Object.keys(positions).sort().join(",");
      const key = ids + "|" + w + "x" + h + "|" + ellipse + "|" + ticksPerRing;
      if (key !== lastLayoutKey) {
        lastLayoutKey = key;
        onLayout(positions);
      }
    }

    function drawLoop() {
      let last = performance.now();
      const frame = (now: number) => {
        const dt = Math.max(0.001, Math.min(0.033, (now - last) / 1000));
        last = now;

        const cssW = w / DPR;
        const cssH = h / DPR;
        const Cx = cssW / 2;
        const Cy = cssH / 2;

        ctx.clearRect(0, 0, cssW, cssH);

        // 1) guides
        if (showGuides) {
          ctx.save();
          ctx.strokeStyle = GUIDE_COLOR;
          ctx.lineWidth = 1;
          for (let r = 0; r < RINGS; r++) {
            const R = ringRadiusFor(r, cssW, cssH);
            ctx.beginPath();
            ctx.ellipse(Cx, Cy, R, R * (ellipse ?? 0.88), 0, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
        }

        // 2) ambient nodes
        for (const n of nodes) {
          n.angle = (n.angle + n.omega * dt) % (Math.PI * 2);
          const R = ringRadiusFor(n.ring, cssW, cssH);
          const x = Cx + Math.cos(n.angle) * R;
          const y = Cy + Math.sin(n.angle) * R * (ellipse ?? 0.88);
          ctx.beginPath();
          ctx.arc(x, y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = DOT_FILL;
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = DOT_STROKE;
          ctx.stroke();
        }

        // 3) anchors (fixed ticks)
        const TAU = Math.PI * 2;
        const positions: Record<string, { x: number; y: number; ring: number }> = {};
        if (anchors?.length) {
          for (const a of anchors) {
            const R = ringRadiusFor(a.ring, cssW, cssH);
            const ang = (((a.slot % (ticksPerRing || 12)) + (ticksPerRing || 12)) % (ticksPerRing || 12)) / (ticksPerRing || 12) * TAU;
            const x = Cx + Math.cos(ang) * R;
            const y = Cy + Math.sin(ang) * R * (ellipse ?? 0.88);
            positions[a.id] = { x, y, ring: a.ring };

            ctx.beginPath();
            ctx.arc(x, y, 2.4, 0, TAU);
            ctx.fillStyle = "rgba(235,240,255,0.9)";
            ctx.fill();
            ctx.lineWidth = 1;
            ctx.strokeStyle = "rgba(235,240,255,0.45)";
            ctx.stroke();
          }
        }

        // 4) nucleus
        if (showNucleus) {
          const unit = Math.min(cssW, cssH) / 6;
          const rad = Math.max(5, unit * 0.12);
          ctx.beginPath();
          ctx.arc(Cx, Cy, rad, 0, Math.PI * 2);
          ctx.fillStyle = NUCLEUS_FILL;
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = NUCLEUS_STK;
          ctx.stroke();
        }

        emitLayout(positions);
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    }

    resize();
    rebuildNodes();
    drawLoop();

    const ro = new ResizeObserver(() => {
      resize();
      rebuildNodes();
      // cause next frame to emit layout
      lastLayoutKey = "";
    });
    ro.observe(wrap);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [
    `${mode}|${height}|${ellipse}|${density}|${showGuides}|${showNucleus}|${JSON.stringify(
      anchors
    )}|${ticksPerRing}|${!!onLayout}`,
  ]);

  const wrapClasses =
    mode === "ambient"
      ? "absolute inset-0"
      : "relative w-full overflow-hidden rounded-2xl border border-white/10 bg-transparent";

  const canvasProps =
    mode === "ambient"
      ? { className: "w-full h-full block", style: undefined as any }
      : { className: "w-full block", style: { height } as any };

  return (
    <div ref={wrapRef} className={wrapClasses}>
      <canvas ref={canvasRef} {...canvasProps} />
    </div>
  );
}
