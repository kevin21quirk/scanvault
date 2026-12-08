import Link from "next/link";
import { Target, Eye, Award, Users, ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ParallaxImage } from "@/components/parallax-image";
import { CountUp } from "@/components/count-up";
import { MarqueeStrip } from "@/components/marquee-strip";
import { VideoHeroBackground } from "@/components/video-hero";

const VALUES = [
  { icon: Target, title: "Precision", desc: "Every document is handled with meticulous attention to detail and accuracy." },
  { icon: Eye, title: "Transparency", desc: "Clear communication and honest processes throughout our partnership." },
  { icon: Award, title: "Excellence", desc: "Committed to delivering the highest quality in every project we undertake." },
  { icon: Users, title: "Partnership", desc: "Building long-term relationships based on trust and mutual success." },
];

export default function About() {
  return (
    <div className="flex flex-col" style={{ background: "#05060b" }}>
      {/* ── Full-bleed cinematic hero ── */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden">
        <VideoHeroBackground />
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

        <div className="container mx-auto px-4 relative z-10 pb-16 md:pb-24 w-full">
          <div className="max-w-5xl">
            <Reveal y={20}>
              <div className="flex items-center gap-4 mb-6">
                <span className="w-10 h-px bg-scanvault-red" />
                <p className="text-sm font-semibold uppercase text-scanvault-red" style={{ letterSpacing: "0.3em" }}>
                  About ScanVault
                </p>
              </div>
            </Reveal>
            <Reveal delay={120} y={30}>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tight mb-6" style={{ textShadow: "0 4px 30px rgba(0,0,0,0.7)" }}>
                Paper out.<br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-300 via-red-400 to-scanvault-red">
                  Intelligence in.
                </span>
              </h1>
            </Reveal>
            <Reveal delay={240} y={24}>
              <p className="text-lg md:text-2xl text-gray-300 max-w-2xl leading-relaxed" style={{ textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}>
                Leading the way in professional document digitalisation and archiving solutions since our inception.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Our story — editorial asymmetric layout ── */}
      <section className="relative py-28 md:py-36 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Reveal>
              <div className="flex items-baseline gap-6 mb-14">
                <span className="text-scanvault-red font-bold text-sm" style={{ letterSpacing: "0.3em" }}>01</span>
                <span className="text-gray-600 uppercase text-sm font-semibold" style={{ letterSpacing: "0.3em" }}>Our Story</span>
                <span className="flex-1 h-px" style={{ background: "linear-gradient(to right, rgba(255,255,255,0.15), transparent)" }} />
              </div>
            </Reveal>

            <div className="grid md:grid-cols-12 gap-10">
              <div className="md:col-span-7">
                <Reveal delay={100}>
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.05] tracking-tight mb-10">
                    Founded on a simple mission
                  </h2>
                </Reveal>
                <Reveal delay={200}>
                  <div className="space-y-6 max-w-xl">
                    <p className="text-gray-400 text-lg leading-relaxed">
                      ScanVault was founded with a simple mission: to help organisations transform their paper archives into efficient, accessible digital workflows. We understand that historic information is valuable, and managing it shouldn't be complicated.
                    </p>
                    <p className="text-gray-400 text-lg leading-relaxed">
                      Today, we serve businesses across various sectors, providing comprehensive solutions for HR records, administrative documentation, client files, resident records, and financial accounts. Our expertise lies not just in digitalisation, but in creating organised, workflow-oriented systems that make information retrieval effortless.
                    </p>
                    <p className="text-gray-400 text-lg leading-relaxed">
                      With state-of-the-art technology and a commitment to security and compliance, we've become the trusted partner for organisations looking to modernise their archiving processes.
                    </p>
                  </div>
                </Reveal>
              </div>

              {/* Oversized ghost stat */}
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
                      10K+
                    </div>
                    <div className="text-gray-500 text-sm font-semibold mt-3" style={{ letterSpacing: "0.25em" }}>
                      DOCUMENTS DIGITISED
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>

            {/* Stats as editorial row */}
            <Reveal delay={200}>
              <div className="grid grid-cols-3 gap-8 mt-24 pt-10 border-t border-white/10">
                {[
                  ["10K+", "Documents digitised"],
                  ["99.9%", "Accuracy rate"],
                  ["24/7", "Secure access"],
                ].map(([num, label], i) => (
                  <div key={label} className={i > 0 ? "border-l border-white/10 pl-8" : ""}>
                    <div className="text-3xl md:text-5xl font-bold text-white mb-2 tracking-tight"><CountUp value={num} /></div>
                    <div className="text-xs md:text-sm text-gray-500 uppercase" style={{ letterSpacing: "0.15em" }}>{label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Parallax interlude ── */}
      <ParallaxImage
        src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1600&auto=format&fit=crop&q=80"
        height="70vh"
        speed={0.22}
      >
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
              Your history, preserved. Your future, digital.
            </p>
          </Reveal>
        </div>
      </ParallaxImage>

      {/* ── Marquee strip ── */}
      <MarqueeStrip items={["Precision", "Transparency", "Excellence", "Partnership", "Security", "Compliance", "Accuracy", "Trust"]} />

      {/* ── Values — editorial numbered triptych+ ── */}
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
                <span className="text-scanvault-red font-bold text-sm" style={{ letterSpacing: "0.3em" }}>02</span>
                <span className="text-gray-600 uppercase text-sm font-semibold" style={{ letterSpacing: "0.3em" }}>Our Values</span>
                <span className="flex-1 h-px" style={{ background: "linear-gradient(to right, rgba(255,255,255,0.15), transparent)" }} />
              </div>
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
              {VALUES.map((v, i) => (
                <Reveal key={v.title} delay={i * 120}>
                  <div className="group">
                    <div
                      className="font-bold text-scanvault-red/20 group-hover:text-scanvault-red/50 transition-colors duration-700 leading-none select-none mb-6"
                      style={{ fontSize: "clamp(3.5rem, 6vw, 5rem)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="text-scanvault-red mb-4 opacity-80 group-hover:opacity-100 group-hover:scale-110 origin-left transition-all duration-500">
                      <v.icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">{v.title}</h3>
                    <p className="text-gray-400 leading-relaxed text-sm">{v.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-scanvault-red to-transparent opacity-50" />
      </section>

      {/* ── CTA — big type minimal ── */}
      <section className="relative py-32 md:py-40 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&auto=format&fit=crop&q=80"
            alt=""
            className="animate-kenburns-slow w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0" style={{ background: "rgba(5,6,11,0.88)" }} />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(220,38,38,0.28), transparent 60%)" }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <h2 className="font-bold text-white leading-[0.95] tracking-tight mb-8" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
                Ready to transform your archives?
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-xl mx-auto">
                Join the many organisations that trust ScanVault with their most important documents.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Link
                  href="/quote"
                  className="group inline-flex items-center gap-3 rounded-full bg-scanvault-red hover:bg-red-700 text-white font-semibold px-10 py-5 text-xl transition-all duration-300 hover:scale-105 shadow-2xl shadow-red-900/50"
                >
                  Get a free quote
                  <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 text-white/90 hover:text-white font-medium text-lg transition-colors"
                >
                  Contact us
                  <ArrowUpRight className="h-5 w-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
