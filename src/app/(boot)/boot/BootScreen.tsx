'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { BootConfig } from './boot.config';

const usePrefersReducedMotion = () =>
  typeof window === 'undefined' ? false :
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useTypewriter(text: string, speed=14, enabled=true) {
  const [out, setOut] = useState('');
  useEffect(() => {
    if (!enabled) { setOut(text); return; }
    let i = 0;
    const id = setInterval(() => {
      setOut(prev => (i < text.length ? text.slice(0, ++i) : prev));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed, enabled]);
  return out;
}

export default function BootScreen() {
  const router = useRouter();
  const reduced = usePrefersReducedMotion();
  const [idx, setIdx] = useState(0);
  const [online, setOnline] = useState(false);
  const startTs = useRef<number | null>(null);

  const steps = BootConfig.steps;
  const current = steps[Math.min(idx, steps.length - 1)];
  const typed = useTypewriter(`${current.label}: ${current.text} ✓`, 10, !reduced);

  const progress = Math.min(idx / steps.length, 1);

  useEffect(() => {
    if (!startTs.current) startTs.current = performance.now();
    const perStep = Math.max(140, Math.floor(BootConfig.minDurationMs / steps.length));
    if (idx < steps.length) {
      const t = setTimeout(() => setIdx(i => i + 1), perStep);
      return () => clearTimeout(t);
    }
    const lock = setTimeout(() => setOnline(true), 200);
    const handoff = setTimeout(() => {
      localStorage.setItem('hasBooted','true');
      router.replace('/');
    }, 520);
    return () => { clearTimeout(lock); clearTimeout(handoff); };
  }, [idx, router]);

  const onSkip = () => {
    localStorage.setItem('hasBooted','true');
    router.replace('/');
  };

  const logLines = useMemo(() => {
    const visible = steps.slice(0, Math.max(1, idx));
    return visible.map((s, i) =>
      i === visible.length - 1 ? `${s.label}: ${s.text} ${i<idx-1?'✓':''}` : `${s.label}: ${s.text} ✓`
    );
  }, [idx, steps]);

  return (
    <div className="relative min-h-dvh bg-black text-neutral-200 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(64,64,64,0.25),transparent_60%)]" />
      <div className="flex items-center justify-between px-6 pt-5 opacity-80">
        <span className="text-xs font-mono tracking-widest">RAHUL.OS • v0.1.0</span>
        <span className="text-xs font-mono">{new Date().toLocaleTimeString()}</span>
      </div>
      <div className="grid md:grid-cols-2 gap-8 px-6 md:px-12 pt-10">
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-5">
          <div className="text-xs font-mono text-neutral-400 mb-2">/var/log/boot</div>
          <div className="h-48 overflow-hidden">
            {logLines.slice(-6).map((line, i) => (
              <div key={i} className="font-mono text-sm leading-6">
                {i === logLines.slice(-6).length - 1 ? typed : line}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-5">
          <div className="text-xs font-mono text-neutral-400 mb-2">services.online</div>
          <ul className="space-y-2">
            {BootConfig.services.map((s, i) => {
              const live = i <= idx;
              return (
                <li key={s.id} className="flex items-center gap-3">
                  <span className={`size-2 rounded-full ${live ? 'bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.7)]' : 'bg-neutral-600'}`} />
                  <span className={`font-mono text-sm ${live ? '' : 'text-neutral-500'}`}>{s.name}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="absolute left-0 right-0 bottom-0 p-6">
        <div className="h-px w-full bg-neutral-800 overflow-hidden">
          <motion.div
            className="h-px bg-neutral-200"
            initial={{ width: 0 }}
            animate={{ width: `${Math.round(progress*100)}%` }}
            transition={{ ease: 'easeOut', duration: 0.2 }}
          />
        </div>
        <div className="mt-3 flex items-center justify-between text-xs font-mono">
          <span className="text-neutral-500">{online ? 'online' : 'booting…'}</span>
          <button onClick={onSkip} className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 border border-white/10">
            Skip ⌘↵
          </button>
        </div>
      </div>
    </div>
  );
}