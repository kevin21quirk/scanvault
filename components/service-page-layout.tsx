import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";

export interface ServicePageData {
  eyebrow: string;
  title: string;
  tagline: string;
  introHeading: string;
  introParagraphs: string[];
  featuresHeading: string;
  features: { title: string; description: string }[];
  benefits: { icon: React.ReactNode; title: string; description: string }[];
  ctaHeading: string;
  ctaText: string;
}

export function ServicePageLayout({ data }: { data: ServicePageData }) {
  return (
    <div className="flex flex-col" style={{ background: "#05060b" }}>
      {/* ── Hero ── */}
      <section className="relative min-h-[520px] flex items-center overflow-hidden">
        {/* Grid backdrop */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        {/* Ambient red glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            width: "900px",
            height: "420px",
            background: "radial-gradient(ellipse, rgba(220,38,38,0.22) 0%, transparent 65%)",
          }}
        />
        {/* Sweep scan line */}
        <div
          className="animate-scan-vertical absolute left-0 right-0 h-px z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, transparent 5%, rgba(220,38,38,0.5) 50%, transparent 95%)" }}
        />

        <div className="container mx-auto px-4 relative z-10 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <p
              className="text-sm font-semibold uppercase text-scanvault-red mb-6"
              style={{ letterSpacing: "0.3em", animation: "film-caption 0.7s ease both" }}
            >
              {data.eyebrow}
            </p>
            <h1
              className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
              style={{ animation: "film-caption 0.7s ease 0.1s both" }}
            >
              {data.title}
            </h1>
            <p
              className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
              style={{ animation: "film-caption 0.7s ease 0.2s both" }}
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
                className="inline-flex items-center justify-center gap-2 rounded-full font-semibold px-8 py-4 text-lg text-white transition-all duration-300 hover:bg-white/10"
                style={{ border: "1px solid rgba(255,255,255,0.2)" }}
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

            {/* Feature panel — dark glass */}
            <div
              className="rounded-3xl p-8"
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
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(220,38,38,0.18), transparent 60%)" }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-5">{data.ctaHeading}</h2>
            <p className="text-lg text-gray-400 mb-9">{data.ctaText}</p>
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
