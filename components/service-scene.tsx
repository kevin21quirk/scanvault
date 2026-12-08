"use client";

import React, { memo, useEffect, useRef, useState } from "react";
import {
  CollectScene,
  PrepareScene,
  ScanScene,
  IndexScene,
  DeliverScene,
  ShredScene,
} from "@/components/process-film";

const SCENES = {
  collect: CollectScene,
  prepare: PrepareScene,
  scan: ScanScene,
  index: IndexScene,
  deliver: DeliverScene,
  shred: ShredScene,
} as const;

export type ServiceSceneKind = keyof typeof SCENES;

const LOOP_MS = 8000;

function ServiceSceneInner({ kind, caption }: { kind: ServiceSceneKind; caption: string }) {
  const [cycle, setCycle] = useState(0);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const Scene = SCENES[kind];

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setCycle((c) => c + 1), LOOP_MS);
    return () => clearInterval(id);
  }, [inView]);

  return (
    <div ref={rootRef} className={inView ? "" : "film-paused"}>
      <div
        className="relative rounded-3xl overflow-hidden"
        style={{
          border: "1px solid rgba(255,255,255,0.12)",
          background: "#090b12",
          boxShadow: "0 30px 90px rgba(0,0,0,0.55), 0 0 60px rgba(220,38,38,0.08)",
        }}
      >
        {/* Scan-line sweep over the scene */}
        <div
          className="animate-scan-vertical absolute left-0 right-0 h-px z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, transparent 5%, rgba(220,38,38,0.4) 50%, transparent 95%)" }}
        />
        <svg viewBox="0 0 800 450" className="film-stage block w-full h-auto" role="img" aria-label={caption}>
          <defs>
            <pattern id="svc-grid" width={40} height={40} patternUnits="userSpaceOnUse">
              <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,0.04)" />
            </pattern>
          </defs>
          <rect width={800} height={450} fill="url(#svc-grid)" />
          <g key={cycle} style={{ animation: "film-fade 0.5s ease both" }}>
            <Scene />
          </g>
        </svg>
      </div>
      <p className="text-center text-sm text-gray-500 mt-4 uppercase" style={{ letterSpacing: "0.2em" }}>
        {caption}
      </p>
    </div>
  );
}

export const ServiceScene = memo(ServiceSceneInner);
