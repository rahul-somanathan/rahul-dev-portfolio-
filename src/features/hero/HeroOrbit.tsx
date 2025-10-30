"use client";
import { useEffect, useRef } from "react";

type Node = {
  angle: number;   // radians
  omega: number;   // rad/s (steady)
  ring: number;    // ring index
  r: number;       // dot radius
};

export default function HeroOrbit({
  mode = "ambient",
  height = 280,
  ellipse = 0.6,          // 1 = circle
  density = 22,
  showGuides = true,       // NEW: show orbit lines
  showNucleus = true,      // NEW: show center
}: {
  mode?: "ambient" | "card";
  height?: number;
  ellipse?: number;
  density?: number;
  showGuides?: boolean;
  showNucleus?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    // Visual palette — tuned for dark UI
    const MAX_DPR     = 2;
    const DOT_FILL    = "rgba(205,214,236,0.55)";
    const DOT_STROKE  = "rgba(205,214,236,0.8)";
    const GUIDE_COLOR = "rgba(205,214,236,0.18)"; // faint but readable
    const NUCLEUS_FILL= "rgba(205,214,236,0.14)";
    const NUCLEUS_STK = "rgba(205,214,236,0.28)";

    const DPR = Math.min(MAX_DPR, Math.max(1, window.devicePixelRatio || 1));
    const RINGS = 4;

    let raf = 0;
    let w = 0, h = 0;

    function resize() {
      const targetW = wrap.clientWidth || window.innerWidth;
      const targetH = mode === "ambient" ? (wrap.clientHeight || window.innerHeight) : height;
      w = canvas.width  = Math.max(1, Math.floor(targetW * DPR));
      h = canvas.height = Math.max(1, Math.floor(targetH * DPR));
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }

    const nodes: Node[] = [];

    function rebuildNodes() {
      nodes.length = 0;

      const cssW = (w || 1) / DPR || (wrap.offsetWidth || 1200);
      const cssH = (h || 1) / DPR || (mode === "ambient" ? (wrap.clientHeight || 700) : height);
      const minDim = Math.min(cssW, cssH);

      // bigger inner void for a clean center
      const INNER = Math.max(92, minDim * 0.18);
      const OUTER = Math.max(minDim * 0.42, INNER + 120);

      const baseCount = Math.max(12, Math.round(density * Math.min(1.4, (wrap.offsetWidth || 1200) / 1200)));

      // simple outward bias
      const perRing: number[] = [];
      for (let r = 0; r < RINGS; r++) {
        const t = r / (RINGS - 1 || 1);
        perRing.push(Math.max(3, Math.round(baseCount / RINGS + t * 2)));
      }

      for (let ring = 0; ring < RINGS; ring++) {
        const t = ring / (RINGS - 1 || 1);
        const R = INNER + (OUTER - INNER) * t;

        const count = perRing[ring];
        for (let i = 0; i < count; i++) {
          const angle = (i / count) * Math.PI * 2 + Math.random() * (Math.PI / 28);
          // Calm speeds: ~45–90s per revolution
          const revSec = 45 + Math.random() * 45;
          const dir = Math.random() < 0.5 ? 1 : -1;
          const omega = dir * ((Math.PI * 2) / revSec);

          nodes.push({
            angle,
            omega,
            ring,
            r: 1.4 + Math.random() * 0.6,
          });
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

        // 1) Orbit guides (ON by default)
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

        // 2) Dots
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

        // 3) Nucleus (ON by default)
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

        raf = requestAnimationFrame(frame);
      };

      raf = requestAnimationFrame(frame);
    }

    // init
    resize();
    rebuildNodes();
    drawLoop();

    const ro = new ResizeObserver(() => {
      resize();
      rebuildNodes();
    });
    ro.observe(wrap);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [mode, height, ellipse, density, showGuides, showNucleus]);

  // wrappers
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
