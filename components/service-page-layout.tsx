import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";

export interface ServicePageData {
  eyebrow: string;
  title: string;
  tagline: string;
  heroImage: string;
  bandImage: string;
  bandStat: string;
  bandLabel: string;
  introHeading: string;
  introParagraphs: string[];
  featuresHeading: string;
  features: { title: string; description: string }[];
  benefits: { icon: React.ReactNode; title: string; description: string }[];
  ctaHeading: string;
  ctaText: string;
}

function FloatingDoc({ delay = false, rotate = 8, scale = 1 }: { delay?: boolean; rotate?: number; scale?: number }) {
  return (
    <div
      className={delay ? "animate-float-delay" : "animate-float"}
      style={{ opacity: 0.55, transform: `rotate(${rotate}deg) scale(${scale})` }}
    >
      <div
        className="w-16 h-20 rounded-lg"
        style={{
          background: "linear-gradient(160deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04))",
          border: "1px solid rgba(255,255,255,0.22)",
          backdropFilter: "blur(4px)",
        }}
      >
        <div className="mx-3 mt-3 space-y-1.5">
          <div className="h-1 rounded-full bg-white/40 w-8" />
          <div className="h-1 rounded-full bg-white/25 w-10" />
          <div className="h-1 rounded-full bg-white/25 w-7" />
          <div className="h-1 rounded-full bg-scanvault-red/70 w-9" />
        </div>
      </div>
    </div>
  );
}

export function ServicePageLayout({ data }: { data: ServicePageData }) {
  return (
    <div className="flex flex-col" style={{ background: "#05060b" }}>
      {/* ── Cinematic image hero ── */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        {/* Ken Burns image */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={data.heroImage}
            alt=""
            className="animate-kenburns w-full h-full object-cover"
          />
        </div>
        {/* Cinematic overlays */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(5,6,11,0.82) 0%, rgba(5,6,11,0.55) 45%, rgba(5,6,11,0.95) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 30% 40%, rgba(220,38,38,0.18), transparent 60%)" }} />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        {/* Scan line sweep */}
        <div
          className="animate-scan-vertical absolute left-0 right-0 h-px z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, transparent 5%, rgba(220,38,38,0.6) 50%, transparent 95%)" }}
        />
        {/* Floating document artefacts */}
        <div className="hidden lg:block absolute left-[8%] top-[20%] pointer-events-none z-10"><FloatingDoc rotate={-10} /></div>
        <div className="hidden lg:block absolute right-[10%] top-[24%] pointer-events-none z-10"><FloatingDoc delay rotate={12} /></div>
        <div className="hidden lg:block absolute right-[18%] bottom-[18%] pointer-events-none z-10"><FloatingDoc rotate={-6} scale={0.75} /></div>

        <div className="container mx-auto px-4 relative z-10 py-28">
          <div className="max-w-4xl mx-auto text-center">
            <p
              className="text-sm font-semibold uppercase text-scanvault-red mb-6"
              style={{ letterSpacing: "0.3em", animation: "film-caption 0.7s ease both", textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}
            >
              {data.eyebrow}
            </p>
            <h1
              className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
              style={{ animation: "film-caption 0.7s ease 0.1s both", textShadow: "0 4px 24px rgba(0,0,0,0.8)" }}
            >
              {data.title}
            </h1>
            <p
              className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10 leading-relaxed"
              style={{ animation: "film-caption 0.7s ease 0.2s both", textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}
            >
              {data.tagline}
            </p>
            <div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              style={{ animation: "film-caption 0.7s ease 0.3s both" }}
            >
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-scanvault-red hover:bg-red-700 text-white font-semibold px-8 py-4 text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-red-900/40"
              >
                Get Free Quote <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full font-semibold px-8 py-4 text-lg text-white transition-all duration-300 hover:bg-white/10 backdrop-blur-sm"
                style={{ border: "1px solid rgba(255,255,255,0.3)" }}
              >
                All Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Intro + features ── */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute top-1/3 right-0 w-[500px] h-[500px] pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(220,38,38,0.07) 0%, transparent 70%)" }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
            <div>
              <div className="w-14 h-1 rounded-full mb-8" style={{ background: "linear-gradient(to right, #DC2626, transparent)" }} />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{data.introHeading}</h2>
              {data.introParagraphs.map((p, i) => (
                <p key={i} className="text-gray-400 text-lg leading-relaxed mb-5">
                  {p}
                </p>
              ))}
            </div>

            <div
              className="rounded-3xl p-8 relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)",
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
              }}
            >
              <div className="h-[2px] w-full rounded-full mb-8 -mt-2" style={{ background: "linear-gradient(to right, #DC2626, transparent)" }} />
              <h3 className="text-xl font-bold text-white mb-7">{data.featuresHeading}</h3>
              <ul className="space-y-5">
                {data.features.map((f) => (
                  <li key={f.title} className="flex items-start gap-4 group">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110"
                      style={{ background: "rgba(220,38,38,0.15)", border: "1px solid rgba(220,38,38,0.3)" }}
                    >
                      <CheckCircle className="h-4 w-4 text-scanvault-red" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">{f.title}</p>
                      <p className="text-sm text-gray-500 mt-1">{f.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Cinematic image band with moving scan laser ── */}
      <section className="relative h-[440px] overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={data.bandImage}
            alt=""
            className="animate-kenburns-slow w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(5,6,11,0.88) 0%, rgba(5,6,11,0.45) 50%, rgba(5,6,11,0.75) 100%)" }} />
        {/* Horizontal red laser scanning across the image */}
        <div
          className="animate-scan-horizontal absolute top-0 bottom-0 w-[3px] z-10 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, rgba(220,38,38,0.9) 30%, rgba(255,120,120,1) 50%, rgba(220,38,38,0.9) 70%, transparent)", boxShadow: "0 0 24px 4px rgba(220,38,38,0.5)" }}
        />
        {/* Stat content */}
        <div className="container mx-auto px-4 relative z-10 h-full flex items-center">
          <div className="max-w-xl">
            <div
              className="inline-block rounded-2xl px-8 py-6"
              style={{
                background: "rgba(10,12,20,0.55)",
                border: "1px solid rgba(255,255,255,0.15)",
                backdropFilter: "blur(16px)",
              }}
            >
              <div className="text-5xl md:text-6xl font-bold text-white mb-2">{data.bandStat}</div>
              <div className="text-scanvault-red font-semibold" style={{ letterSpacing: "0.15em" }}>{data.bandLabel}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Benefits — glowing ring icons ── */}
      <section className="relative py-20 overflow-hidden" style={{ background: "#07080f" }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(220,38,38,0.12) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-scanvault-red to-transparent opacity-60" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-scanvault-red to-transparent opacity-60" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">
            {data.benefits.map((b) => (
              <div key={b.title} className="group text-center relative">
                <div className="relative inline-flex w-[104px] h-[104px] items-center justify-center mb-7">
                  <div className="absolute w-[104px] h-[104px] rounded-full border border-scanvault-red/20 animate-neon-pulse" />
                  <div className="absolute w-[84px] h-[84px] rounded-full border border-scanvault-red/30 group-hover:border-scanvault-red/60 transition-colors duration-500" />
                  <div className="absolute w-16 h-16 rounded-full bg-scanvault-red blur-2xl opacity-30 group-hover:opacity-60 transition-opacity duration-500" />
                  <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-scanvault-red to-red-700 flex items-center justify-center z-10 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-red-900/40 text-white">
                    {b.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-scanvault-red transition-colors duration-300">
                  {b.title}
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm max-w-xs mx-auto">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <img src={data.heroImage} alt="" className="animate-kenburns-slow w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0" style={{ background: "rgba(5,6,11,0.86)" }} />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(220,38,38,0.25), transparent 60%)" }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-5">{data.ctaHeading}</h2>
            <p className="text-lg text-gray-300 mb-9">{data.ctaText}</p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-full bg-scanvault-red hover:bg-red-700 text-white font-semibold px-9 py-4 text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-red-900/40"
            >
              Request Free Quote <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
