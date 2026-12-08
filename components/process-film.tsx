"use client";

import React, { memo, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";

const SCENE_SECONDS = 8;
const EASE = "cubic-bezier(0.22, 0.61, 0.36, 1)";
const RED = "#DC2626";
const LINE = "rgba(255,255,255,0.35)";
const FAINT = "rgba(255,255,255,0.12)";
const PANEL = "#0d1018";

const SCENES = [
  { title: "Secure collection", text: "We agree a risk assessment with you, then seal, log and collect your boxes. Chain of custody starts at your door." },
  { title: "Document preparation", text: "Staples, clips and bindings come out. Pages are repaired, aligned and batched ready for scanning." },
  { title: "High-speed scanning", text: "Every page is captured as a crisp digital image and quality-checked before it moves on." },
  { title: "Indexing & OCR", text: "Text recognition and metadata tagging make every file searchable by name, reference or date." },
  { title: "Secure delivery", text: "Your archive is delivered into SharePoint, your cloud storage or the ScanVault portal over an encrypted transfer." },
  { title: "Shred & certify", text: "Once the digital archive is in place, the paper can be securely shredded, with a Certificate of Destruction for every job." },
];

type Vars = Record<`--${string}`, string | number>;

function anim(name: string, delay: number, duration = 0.6, vars: Vars = {}, easing = EASE): React.CSSProperties {
  return { animation: `${name} ${duration}s ${easing} ${delay}s both`, ...vars } as React.CSSProperties;
}

function Paper({ x, y, w = 70, h = 90, digital = false }: { x: number; y: number; w?: number; h?: number; digital?: boolean }) {
  const rows = Math.floor((h - 24) / 12);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={4} fill={digital ? "rgba(220,38,38,0.14)" : "#f1f5f9"} stroke={digital ? RED : "none"} strokeWidth={1.5} />
      {Array.from({ length: rows }, (_, i) => (
        <rect key={i} x={x + 10} y={y + 14 + i * 12} width={(w - 20) * (i % 3 === 2 ? 0.6 : 1)} height={3} rx={1.5} fill={digital ? "rgba(248,113,113,0.8)" : "#94a3b8"} />
      ))}
    </g>
  );
}

function Tick({ x, y, label, delay }: { x: number; y: number; label: string; delay: number }) {
  return (
    <g className="film-box" style={anim("film-pop", delay, 0.5)}>
      <circle cx={x + 10} cy={y} r={10} fill={RED} />
      <path d={`M${x + 5} ${y} l4 4 l7 -8`} fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
      <text x={x + 30} y={y + 5} fill="#fff" fontSize={15} fontWeight={600}>{label}</text>
    </g>
  );
}

function Chip({ x, y, w, label, value, delay }: { x: number; y: number; w: number; label: string; value?: string; delay: number }) {
  return (
    <g className="film-box" style={anim("film-pop", delay, 0.5)}>
      <rect x={x} y={y} width={w} height={32} rx={16} fill="rgba(255,255,255,0.06)" stroke={LINE} />
      <text x={x + 16} y={y + 21} fontSize={13} fill="rgba(255,255,255,0.55)">
        {label}
        {value && <tspan dx={10} fill="#fff" fontWeight={700}>{value}</tspan>}
      </text>
    </g>
  );
}

function ArchiveBox({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width={70} height={50} rx={3} fill="#1f2937" stroke={LINE} />
      <rect x={x - 2} y={y} width={74} height={10} rx={2} fill="#374151" />
      <rect x={x + 16} y={y + 20} width={38} height={18} rx={2} fill="#f1f5f9" />
      {[0, 6, 10, 17, 22, 28].map((o) => (
        <rect key={o} x={x + 20 + o} y={y + 24} width={o % 4 === 0 ? 3 : 1.5} height={10} fill="#0f172a" />
      ))}
    </g>
  );
}

export function CollectScene() {
  return (
    <g>
      <line x1={40} y1={372} x2={760} y2={372} stroke={FAINT} strokeWidth={2} />
      <rect x={50} y={350} width={246} height={8} rx={2} fill="#374151" />
      <rect x={62} y={358} width={8} height={14} fill="#374151" />
      <rect x={276} y={358} width={8} height={14} fill="#374151" />

      <g style={anim("film-from", 0, 1.2, { "--fx": "420px" })}>
        <text x={558} y={224} textAnchor="middle" fontSize={12} letterSpacing={4} fill="rgba(255,255,255,0.5)">SCANVAULT</text>
        <rect x={440} y={236} width={236} height={114} rx={6} fill="rgba(255,255,255,0.03)" stroke={LINE} strokeWidth={2} />
        <path d="M676 268 h38 l26 36 v46 h-64 z" fill={RED} />
        <path d="M684 276 h26 l18 26 h-44 z" fill="#0b0d14" opacity={0.7} />
        <circle cx={492} cy={356} r={17} fill="#0b0d14" stroke="#fff" strokeWidth={3} />
        <circle cx={702} cy={356} r={17} fill="#0b0d14" stroke="#fff" strokeWidth={3} />
      </g>

      <g style={anim("film-to", 2.6, 1, { "--tx": "386px" })}><ArchiveBox x={60} y={300} /></g>
      <g style={anim("film-to", 2.0, 1, { "--tx": "386px" })}><ArchiveBox x={138} y={300} /></g>
      <g style={anim("film-to", 1.4, 1, { "--tx": "386px" })}><ArchiveBox x={216} y={300} /></g>

      <Tick x={60} y={80} label="Risk assessment signed off" delay={0.5} />
      <Tick x={60} y={116} label="Boxes sealed and logged" delay={3.8} />
      <Tick x={60} y={152} label="Chain of custody begins" delay={4.6} />
    </g>
  );
}

export function PrepareScene() {
  return (
    <g>
      <g style={anim("film-from", 4.2, 0.8, { "--fx": "-200px", "--fo": 0 })}>
        <rect x={70} y={160} width={120} height={150} rx={4} fill="#f1f5f9" />
        {[0, 9, 15, 26, 34, 45, 52, 63, 72, 80].map((o) => (
          <rect key={o} x={86 + o} y={184} width={o % 2 === 0 ? 5 : 2.5} height={44} fill="#0f172a" />
        ))}
        <text x={130} y={262} textAnchor="middle" fontSize={12} fontWeight={700} fill="#0f172a">BATCH 0142</text>
        <rect x={90} y={276} width={80} height={4} rx={2} fill="#94a3b8" />
      </g>

      <g className="film-box" style={{ transform: "rotate(-8deg)", animation: `film-straighten 0.8s ${EASE} 3s both` }}>
        <Paper x={290} y={90} w={200} h={270} />
      </g>
      <rect x={300} y={118} width={30} height={6} rx={2} fill="#9ca3af" style={anim("film-to", 1, 0.9, { "--tx": "-150px", "--ty": "-80px", "--to": 0 })} />
      <rect x={462} y={78} width={16} height={46} rx={8} fill="none" stroke="#9ca3af" strokeWidth={4} style={anim("film-to", 1.7, 0.9, { "--tx": "150px", "--ty": "-70px", "--to": 0 })} />

      <Tick x={545} y={150} label="Staples removed" delay={1.7} />
      <Tick x={545} y={186} label="Clips and bindings out" delay={2.4} />
      <Tick x={545} y={222} label="Pages aligned, repaired" delay={3.7} />
      <Tick x={545} y={258} label="Batch barcoded" delay={4.9} />
    </g>
  );
}

export function ScanScene() {
  return (
    <g>
      <line x1={40} y1={300} x2={760} y2={300} stroke={LINE} strokeWidth={3} strokeDasharray="16 16" style={{ animation: "film-dash 0.8s linear infinite" }} />

      {[0.3, 2.1, 3.9].map((d) => (
        <g key={d} style={anim("film-travel", d, 2.2, { "--tx": "290px" }, "linear")}><Paper x={60} y={205} /></g>
      ))}
      {[1.6, 3.4, 5.2].map((d) => (
        <g key={d} style={anim("film-travel", d, 2.2, { "--tx": "280px" }, "linear")}><Paper x={400} y={205} digital /></g>
      ))}

      <rect x={320} y={140} width={200} height={190} rx={16} fill={PANEL} stroke={LINE} strokeWidth={2} />
      <rect x={344} y={162} width={152} height={6} rx={3} fill={RED} style={{ animation: "film-pulse 1s ease-in-out infinite" }} />
      <rect x={344} y={186} width={152} height={120} rx={8} fill="rgba(220,38,38,0.06)" stroke="rgba(220,38,38,0.35)" />
      <rect x={348} y={190} width={4} height={112} rx={2} fill={RED} style={{ animation: "film-to 1.1s ease-in-out infinite alternate", "--tx": "140px" } as React.CSSProperties} />

      <text x={60} y={346} fontSize={11} letterSpacing={3} fill="rgba(255,255,255,0.45)">PAPER IN</text>
      <text x={740} y={346} textAnchor="end" fontSize={11} letterSpacing={3} fill="rgba(248,113,113,0.9)">DIGITAL OUT</text>

      <Tick x={60} y={70} label="Every page captured" delay={1} />
      <Tick x={60} y={106} label="Image quality checked" delay={3.2} />
    </g>
  );
}

export function IndexScene() {
  const fields = [
    { y: 92, w: 150, label: "Name", value: "J. Smith" },
    { y: 180, w: 120, label: "Reference", value: "HR-00421" },
    { y: 268, w: 100, label: "Date", value: "12/03/2019" },
  ];
  return (
    <g>
      <rect x={110} y={50} width={240} height={350} rx={6} fill="#f1f5f9" />
      {Array.from({ length: 14 }, (_, i) => (
        <rect key={i} x={130} y={76 + i * 22} width={i % 4 === 3 ? 120 : 200} height={4} rx={2} fill="#cbd5e1" />
      ))}
      {fields.map((f) => (
        <rect key={f.label} x={130} y={f.y + 6} width={f.w - 12} height={10} rx={2} fill="#334155" />
      ))}
      <rect x={110} y={50} width={240} height={3} fill={RED} style={anim("film-to", 0.3, 2.4, { "--ty": "347px", "--to": 0 }, "linear")} />

      {fields.map((f, i) => {
        const d = 1 + i * 0.8;
        return (
          <g key={f.label}>
            <rect x={124} y={f.y} width={f.w} height={22} rx={3} fill="rgba(220,38,38,0.12)" stroke={RED} strokeWidth={2} pathLength={1} strokeDasharray={1}
              style={{ animation: `film-draw 0.6s ${EASE} ${d}s both, film-fade 0.3s ease ${d}s both` }} />
            <path d={`M${124 + f.w} ${f.y + 11} H470`} fill="none" stroke={RED} strokeWidth={1.5} pathLength={1} strokeDasharray={1} style={anim("film-draw", d + 0.4, 0.5)} />
            <Chip x={470} y={f.y - 5} w={250} label={f.label} value={f.value} delay={d + 0.8} />
          </g>
        );
      })}

      <g className="film-box" style={anim("film-pop", 4.6, 0.5)}>
        <rect x={470} y={330} width={250} height={40} rx={20} fill="rgba(255,255,255,0.06)" stroke={RED} strokeWidth={1.5} />
        <circle cx={494} cy={349} r={7} fill="none" stroke="#fff" strokeWidth={2} />
        <path d="M499 354 l6 6" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
        <text x={516} y={355} fontSize={14} fill="#fff">Search &quot;Smith&quot;</text>
      </g>
      <Tick x={476} y={402} label="Found in seconds" delay={5.5} />
    </g>
  );
}

export function DeliverScene() {
  const routes = [
    { d: "M470 205 C525 205 525 100 580 100", y: 84, label: "SharePoint" },
    { d: "M470 205 H580", y: 189, label: "Your cloud storage" },
    { d: "M470 205 C525 205 525 310 580 310", y: 294, label: "ScanVault portal" },
  ];
  return (
    <g>
      {[0.3, 0.9, 1.5].map((d) => (
        <g key={d} style={anim("film-travel", d, 1.4, { "--tx": "290px" })}><Paper x={60} y={160} digital /></g>
      ))}

      <circle cx={400} cy={205} r={86} fill="none" stroke="rgba(220,38,38,0.3)" strokeWidth={1.5} style={{ animation: "film-pulse 2s ease-in-out infinite" }} />
      <circle cx={400} cy={205} r={70} fill={PANEL} stroke={RED} strokeWidth={2} />
      <g className="film-box" style={anim("film-pop", 2.6, 0.5)}>
        <path d="M385 198 v-12 a15 15 0 0 1 30 0 v12" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
        <rect x={376} y={198} width={48} height={38} rx={6} fill={RED} />
        <circle cx={400} cy={215} r={4.5} fill="#fff" />
      </g>

      {routes.map((r, i) => (
        <g key={r.label}>
          <path d={r.d} fill="none" stroke={LINE} strokeWidth={2} pathLength={1} strokeDasharray={1} style={anim("film-draw", 3.3 + i * 0.3, 0.6)} />
          <Chip x={580} y={r.y} w={170} label={r.label} delay={3.9 + i * 0.3} />
        </g>
      ))}

      <Tick x={60} y={340} label="Encrypted transfer" delay={3} />
      <Tick x={60} y={376} label="Role-based access" delay={5.2} />
      <Tick x={60} y={412} label="Full audit trail" delay={5.8} />
    </g>
  );
}

export function ShredScene() {
  return (
    <g>
      {[0.5, 2].map((d) => (
        <g key={d} style={anim("film-to", d, 1.4, { "--ty": "150px", "--to": 0 }, "ease-in")}><Paper x={215} y={60} /></g>
      ))}
      <rect x={165} y={270} width={170} height={130} rx={6} fill="rgba(255,255,255,0.03)" stroke={FAINT} strokeWidth={2} />
      {[1.5, 3].map((wave) =>
        Array.from({ length: 8 }, (_, i) => (
          <rect key={`${wave}-${i}`} x={186 + i * 17} y={272} width={6} height={28} rx={1} fill="#cbd5e1"
            style={anim("film-travel", wave + i * 0.07, 1.1, { "--ty": "90px" }, "ease-in")} />
        ))
      )}
      <rect x={150} y={200} width={200} height={72} rx={10} fill={PANEL} stroke={LINE} strokeWidth={2} />
      <line x1={180} y1={216} x2={320} y2={216} stroke={RED} strokeWidth={4} strokeLinecap="round" style={{ animation: "film-pulse 0.9s ease-in-out infinite" }} />

      <g style={anim("film-from", 3.6, 0.9, { "--fx": "300px", "--fo": 0 })}>
        <rect x={450} y={70} width={270} height={290} rx={8} fill="#f8fafc" />
        <rect x={450} y={70} width={270} height={8} rx={4} fill={RED} />
        <text x={585} y={116} textAnchor="middle" fontSize={13} fontWeight={800} letterSpacing={1.5} fill="#0f172a">CERTIFICATE OF</text>
        <text x={585} y={136} textAnchor="middle" fontSize={13} fontWeight={800} letterSpacing={1.5} fill="#0f172a">DESTRUCTION</text>
        {[166, 184, 202].map((y, i) => (
          <rect key={y} x={480} y={y} width={i === 2 ? 130 : 210} height={4} rx={2} fill="#cbd5e1" />
        ))}
        <rect x={480} y={318} width={90} height={3} rx={1.5} fill="#94a3b8" />
        <rect x={600} y={318} width={90} height={3} rx={1.5} fill="#94a3b8" />
      </g>
      <g className="film-box" style={anim("film-stamp", 4.8, 0.5)}>
        <rect x={500} y={236} width={170} height={46} rx={6} fill="none" stroke={RED} strokeWidth={3} />
        <text x={585} y={267} textAnchor="middle" fontSize={21} fontWeight={900} letterSpacing={3} fill={RED}>DESTROYED</text>
      </g>

      <Tick x={450} y={392} label="GDPR-compliant destruction" delay={5.5} />
      <Tick x={450} y={426} label="Certificate for every job" delay={6.1} />
    </g>
  );
}

const SCENE_VIEWS = [CollectScene, PrepareScene, ScanScene, IndexScene, DeliverScene, ShredScene];

function ProcessFilmInner() {
  const [scene, setScene] = useState(0);
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const goTo = useCallback((index: number) => {
    setScene(index);
    setRun((r) => r + 1);
  }, []);

  const Scene = SCENE_VIEWS[scene];
  const active = SCENES[scene];
  const paused = !playing || !inView;

  return (
    <section ref={rootRef} data-sidebar-theme="dark" className={`relative py-24 overflow-hidden ${paused ? "film-paused" : ""}`} style={{ background: "#05060b" }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(220,38,38,0.14), transparent 60%)" }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-sm font-semibold uppercase text-scanvault-red mb-4" style={{ letterSpacing: "0.3em" }}>How it works</p>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-5">From paper to searchable archive</h2>
          <p className="text-lg md:text-xl text-gray-400">Watch what happens to your documents, from the moment we collect them to the moment you search for one.</p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="rounded-3xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.12)", background: "#090b12", boxShadow: "0 40px 120px rgba(220,38,38,0.18)" }}>
            <svg viewBox="0 0 800 450" className="film-stage block w-full h-auto" role="img" aria-label={`Step ${scene + 1} of ${SCENES.length}: ${active.title}. ${active.text}`}>
              <defs>
                <pattern id="film-grid" width={40} height={40} patternUnits="userSpaceOnUse">
                  <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,0.04)" />
                </pattern>
              </defs>
              <rect width={800} height={450} fill="url(#film-grid)" />
              <g key={`${scene}-${run}`} style={{ animation: "film-fade 0.5s ease both" }}>
                <Scene />
              </g>
            </svg>

            <div className="flex items-center gap-4 md:gap-6 px-5 md:px-8 py-5" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause animation" : "Play animation"}
                className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center bg-scanvault-red text-white hover:bg-red-700 transition-colors"
              >
                {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
              </button>
              <div key={scene} className="min-w-0" style={{ animation: "film-caption 0.5s ease both" }}>
                <p className="text-xs font-semibold text-scanvault-red mb-1" style={{ letterSpacing: "0.2em" }}>
                  STEP {String(scene + 1).padStart(2, "0")} / {String(SCENES.length).padStart(2, "0")}
                </p>
                <h3 className="text-xl md:text-2xl font-bold text-white">{active.title}</h3>
                <p className="text-sm md:text-base text-gray-400 mt-1">{active.text}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mt-6">
            {SCENES.map((s, i) => (
              <button key={s.title} type="button" onClick={() => goTo(i)} aria-current={i === scene ? "step" : undefined} className="group text-left">
                <span className="block h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.12)" }}>
                  {i < scene && <span className="block h-full bg-scanvault-red" />}
                  {i === scene && (
                    <span
                      key={`${scene}-${run}`}
                      className="film-progress-fill block h-full bg-scanvault-red"
                      style={{ animation: `film-progress ${SCENE_SECONDS}s linear both` }}
                      onAnimationEnd={() => goTo((scene + 1) % SCENES.length)}
                    />
                  )}
                </span>
                <span className={`block mt-3 text-xs font-bold ${i === scene ? "text-scanvault-red" : "text-gray-600"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className={`block text-sm font-semibold transition-colors ${i === scene ? "text-white" : "text-gray-500 group-hover:text-gray-300"}`}>{s.title}</span>
              </button>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/quote" className="inline-flex items-center gap-2 rounded-full bg-scanvault-red hover:bg-red-700 text-white font-semibold px-8 py-4 text-lg transition-colors">
              Get a free quote <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export const ProcessFilm = memo(ProcessFilmInner);
