import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ParallaxImage } from "@/components/parallax-image";
import { ServiceScene, ServiceSceneKind } from "@/components/service-scene";
import { MarqueeStrip } from "@/components/marquee-strip";

export interface ServicePageData {
  eyebrow: string;
  title: string;
  tagline: string;
  heroImage: string;
  bandImage: string;
  bandStat: string;
  bandLabel: string;
  scene: ServiceSceneKind;
  sceneCaption: string;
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
      {/* ── Full-bleed cinematic hero ── */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <img src={data.heroImage} alt="" className="animate-kenburns w-full h-full object-cover" />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(5,6,11,0.55) 0%, rgba(5,6,11,0.25) 40%, rgba(5,6,11,0.92) 100%)",
          }}
        />
        <div
          className="animate-scan-vertical absolute left-0 right-0 h-px z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, transparent 5%, rgba(220,38,38,0.6) 50%, transparent 95%)" }}
        />

        {/* Editorial bottom-left typography */}
        <div className="container mx-auto px-4 relative z-10 pb-16 md:pb-24 w-full">
          <div className="max-w-5xl">
            <Reveal y={20}>
              <div className="flex items-center gap-4 mb-6">
                <span className="w-10 h-px bg-scanvault-red" />
                <p className="text-sm font-semibold uppercase text-scanvault-red" style={{ letterSpacing: "0.3em" }}>
                  {data.eyebrow}
                </p>
              </div>
            </Reveal>
            <Reveal delay={120} y={30}>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tight mb-6" style={{ textShadow: "0 4px 30px rgba(0,0,0,0.7)" }}>
                {data.title}
              </h1>
            </Reveal>
            <Reveal delay={240} y={24}>
              <p className="text-lg md:text-2xl text-gray-300 max-w-2xl leading-relaxed mb-10" style={{ textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}>
                {data.tagline}
              </p>
            </Reveal>
            <Reveal delay={360} y={20}>
              <div className="flex flex-wrap items-center gap-6">
                <Link
                  href="/quote"
                  className="group inline-flex items-center gap-3 rounded-full bg-scanvault-red hover:bg-red-700 text-white font-semibold px-8 py-4 text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-red-900/40"
                >
                  Get Free Quote
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-2 text-white/90 hover:text-white font-medium text-lg transition-colors"
                >
                  All services
                  <ArrowUpRight className="h-5 w-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Editorial intro — oversized typography, asymmetric ── */}
      <section className="relative py-28 md:py-36 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Reveal>
              <div className="flex items-baseline gap-6 mb-14">
                <span className="text-scanvault-red font-bold text-sm" style={{ letterSpacing: "0.3em" }}>01</span>
                <span className="text-gray-600 uppercase text-sm font-semibold" style={{ letterSpacing: "0.3em" }}>The service</span>
                <span className="flex-1 h-px" style={{ background: "linear-gradient(to right, rgba(255,255,255,0.15), transparent)" }} />
              </div>
            </Reveal>

            <div className="grid md:grid-cols-12 gap-10">
              <div className="md:col-span-7">
                <Reveal delay={100}>
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.05] tracking-tight mb-10">
                    {data.introHeading}
                  </h2>
                </Reveal>
                <Reveal delay={200}>
                  <div className="space-y-6 max-w-xl">
                    {data.introParagraphs.map((p, i) => (
                      <p key={i} className="text-gray-400 text-lg leading-relaxed">
                        {p}
                      </p>
                    ))}
                  </div>
                </Reveal>
              </div>

              {/* Oversized ghost stat as visual anchor */}
              <div className="md:col-span-5 flex items-end justify-end">
                <Reveal delay={300}>
                  <div className="text-right select-none">
                    <div
                      className="font-bold leading-none tracking-tighter"
                      style={{
                        fontSize: "clamp(4.5rem, 10vw, 9rem)",
                        background: "linear-gradient(135deg, rgba(220,38,38,0.9), rgba(220,38,38,0.25))",
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        color: "transparent",
                      }}
                    >
                      {data.bandStat}
                    </div>
                    <div className="text-gray-500 text-sm font-semibold mt-3" style={{ letterSpacing: "0.25em" }}>
                      {data.bandLabel}
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Animated scene — the process in motion ── */}
      <section className="relative py-20 overflow-hidden" style={{ background: "#07080f" }}>
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-scanvault-red to-transparent opacity-50" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(220,38,38,0.1), transparent 55%)" }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <Reveal>
              <ServiceScene kind={data.scene} caption={data.sceneCaption} />
            </Reveal>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-scanvault-red to-transparent opacity-50" />
      </section>

      {/* ── Full-width parallax interlude ── */}
      <ParallaxImage src={data.bandImage} height="70vh" speed={0.22}>
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <Reveal>
            <p
              className="text-white font-bold text-center px-6 leading-tight"
              style={{
                fontSize: "clamp(1.8rem, 4.5vw, 3.5rem)",
                textShadow: "0 4px 30px rgba(0,0,0,0.85)",
                maxWidth: "20ch",
              }}
            >
              {data.ctaHeading}
            </p>
          </Reveal>
        </div>
      </ParallaxImage>

      {/* ── Features — editorial numbered rows, no boxes ── */}
      <section className="relative py-28 md:py-36">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Reveal>
              <div className="flex items-baseline gap-6 mb-16">
                <span className="text-scanvault-red font-bold text-sm" style={{ letterSpacing: "0.3em" }}>02</span>
                <span className="text-gray-600 uppercase text-sm font-semibold" style={{ letterSpacing: "0.3em" }}>{data.featuresHeading}</span>
                <span className="flex-1 h-px" style={{ background: "linear-gradient(to right, rgba(255,255,255,0.15), transparent)" }} />
              </div>
            </Reveal>

            <div>
              {data.features.map((f, i) => (
                <Reveal key={f.title} delay={i * 90}>
                  <div className="group grid md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 border-b border-white/10 items-baseline hover:border-scanvault-red/40 transition-colors duration-500">
                    <div className="md:col-span-1">
                      <span className="text-scanvault-red/60 group-hover:text-scanvault-red font-mono text-sm transition-colors duration-500">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="md:col-span-5">
                      <h3 className="text-2xl md:text-4xl font-bold text-white group-hover:translate-x-2 transition-transform duration-500 tracking-tight">
                        {f.title}
                      </h3>
                    </div>
                    <div className="md:col-span-6">
                      <p className="text-gray-400 text-lg leading-relaxed md:text-right">{f.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Benefits — oversized type triptych ── */}
      <section className="relative py-28 md:py-36 overflow-hidden" style={{ background: "#07080f" }}>
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-scanvault-red to-transparent opacity-50" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(220,38,38,0.1) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <Reveal>
              <div className="flex items-baseline gap-6 mb-16">
                <span className="text-scanvault-red font-bold text-sm" style={{ letterSpacing: "0.3em" }}>03</span>
                <span className="text-gray-600 uppercase text-sm font-semibold" style={{ letterSpacing: "0.3em" }}>Why it matters</span>
                <span className="flex-1 h-px" style={{ background: "linear-gradient(to right, rgba(255,255,255,0.15), transparent)" }} />
              </div>
            </Reveal>

            <div className="grid md:grid-cols-3 gap-12 md:gap-8">
              {data.benefits.map((b, i) => (
                <Reveal key={b.title} delay={i * 120}>
                  <div className="group relative">
                    <div
                      className="font-bold text-scanvault-red/20 group-hover:text-scanvault-red/50 transition-colors duration-700 leading-none select-none mb-6"
                      style={{ fontSize: "clamp(3.5rem, 6vw, 5.5rem)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="text-scanvault-red mb-4 opacity-80 group-hover:opacity-100 group-hover:scale-110 origin-left transition-all duration-500">
                      {b.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">{b.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{b.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-scanvault-red to-transparent opacity-50" />
      </section>

      {/* ── Marquee strip ── */}
      <MarqueeStrip />

      {/* ── CTA — big type, minimal ── */}
      <section className="relative py-32 md:py-40 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <img src={data.heroImage} alt="" className="animate-kenburns-slow w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0" style={{ background: "rgba(5,6,11,0.88)" }} />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(220,38,38,0.28), transparent 60%)" }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <h2
                className="font-bold text-white leading-[0.95] tracking-tight mb-8"
                style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
              >
                {data.ctaHeading}
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-xl mx-auto">{data.ctaText}</p>
            </Reveal>
            <Reveal delay={240}>
              <Link
                href="/quote"
                className="group inline-flex items-center gap-3 rounded-full bg-scanvault-red hover:bg-red-700 text-white font-semibold px-10 py-5 text-xl transition-all duration-300 hover:scale-105 shadow-2xl shadow-red-900/50"
              >
                Request Free Quote
                <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
