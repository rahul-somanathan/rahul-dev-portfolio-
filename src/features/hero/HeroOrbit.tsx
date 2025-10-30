"use client";
import { useEffect, useRef } from "react";

type Node = { r: number; a: number; speed: number; dist: number };

export default function HeroOrbit() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;
    let w = (canvas.width = canvas.offsetWidth * devicePixelRatio);
    let h = (canvas.height = 280 * devicePixelRatio);
    ctx.scale(devicePixelRatio, devicePixelRatio);

    const center = { x: w / devicePixelRatio / 2, y: (h / devicePixelRatio) / 2 };
    const nodes: Node[] = Array.from({ length: 22 }, (_, i) => ({
      r: 2,
      a: Math.random() * Math.PI * 2,
      speed: 0.002 + Math.random() * 0.004,
      dist: 40 + Math.random() * 110 + (i % 4 === 0 ? 40 : 0),
    }));

    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.scale(1, 1);

      // faint background ring
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      [60, 100, 140, 180].forEach(r => {
        ctx.beginPath();
        ctx.arc(center.x, center.y, r, 0, Math.PI * 2);
        ctx.stroke();
      });

      // nodes
      nodes.forEach(n => {
        n.a += n.speed;
        const x = center.x + Math.cos(n.a) * n.dist;
        const y = center.y + Math.sin(n.a) * n.dist * 0.6;
        ctx.fillStyle = "rgba(122,162,255,0.9)";
        ctx.beginPath();
        ctx.arc(x, y, n.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // nucleus
      ctx.fillStyle = "rgba(255,255,255,0.15)";
      ctx.beginPath();
      ctx.arc(center.x, center.y, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
      raf = requestAnimationFrame(draw);
    }
    draw();

    const onResize = () => {
      w = canvas.width = canvas.offsetWidth * devicePixelRatio;
      h = canvas.height = 280 * devicePixelRatio;
      ctx.setTransform(1,0,0,1,0,0);
      ctx.scale(devicePixelRatio, devicePixelRatio);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-card">
      <canvas ref={ref} className="w-full h-[280px] block" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-bg/40" />
    </div>
  );
}
