import Link from "next/link";
import { Target, Eye, Award, Users, ArrowRight } from "lucide-react";

const VALUES = [
  { icon: Target, title: "Precision", desc: "Every document is handled with meticulous attention to detail and accuracy." },
  { icon: Eye, title: "Transparency", desc: "Clear communication and honest processes throughout our partnership." },
  { icon: Award, title: "Excellence", desc: "Committed to delivering the highest quality in every project we undertake." },
  { icon: Users, title: "Partnership", desc: "Building long-term relationships based on trust and mutual success." },
];

export default function About() {
  return (
    <div className="flex flex-col" style={{ background: "#05060b" }}>
      {/* ── Hero ── */}
      <section className="relative min-h-[520px] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{ width: "900px", height: "420px", background: "radial-gradient(ellipse, rgba(220,38,38,0.22) 0%, transparent 65%)" }}
        />
        <div
          className="animate-scan-vertical absolute left-0 right-0 h-px z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, transparent 5%, rgba(220,38,38,0.5) 50%, transparent 95%)" }}
        />

        <div className="container mx-auto px-4 relative z-10 py-24">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-semibold uppercase text-scanvault-red mb-6" style={{ letterSpacing: "0.3em", animation: "film-caption 0.7s ease both" }}>
              About ScanVault
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight" style={{ animation: "film-caption 0.7s ease 0.1s both" }}>
              Paper out.<br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-300 via-red-400 to-scanvault-red">
                Intelligence in.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 leading-relaxed" style={{ animation: "film-caption 0.7s ease 0.2s both" }}>
              Leading the way in professional document digitalisation and archiving solutions since our inception.
            </p>
          </div>
        </div>
      </section>

      {/* ── Our story ── */}
      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute top-1/4 right-0 w-[500px] h-[500px] pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(220,38,38,0.07) 0%, transparent 70%)" }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-5 mb-10">
              <h2 className="text-sm font-bold uppercase text-scanvault-red whitespace-nowrap" style={{ letterSpacing: "0.25em" }}>Our Story</h2>
              <div className="h-px flex-1" style={{ background: "linear-gradient(to right, rgba(220,38,38,0.4), transparent)" }} />
            </div>

            <p className="text-2xl md:text-3xl font-bold text-white leading-snug mb-10">
              ScanVault was founded with a simple mission: to help organisations transform their paper archives into efficient, accessible digital workflows.
            </p>

            <div className="grid md:grid-cols-2 gap-10">
              <p className="text-gray-400 text-lg leading-relaxed">
                We understand that historic information is valuable, and managing it shouldn't be complicated. Today, we serve businesses across various sectors, providing comprehensive solutions for HR records, administrative documentation, client files, resident records, and financial accounts.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                Our expertise lies not just in digitalisation, but in creating organised, workflow-oriented systems that make information retrieval effortless. With state-of-the-art technology and a commitment to security and compliance, we've become the trusted partner for organisations looking to modernise their archiving processes.
              </p>
            </div>

            {/* Stats strip */}
            <div className="grid grid-cols-3 gap-6 mt-16">
              {[
                ["10K+", "Documents digitised"],
                ["99.9%", "Accuracy rate"],
                ["24/7", "Secure access"],
              ].map(([num, label]) => (
                <div
                  key={label}
                  className="rounded-2xl p-6 text-center"
                  style={{
                    background: "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">{num}</div>
                  <div className="text-xs md:text-sm text-gray-500">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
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
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase text-scanvault-red mb-4" style={{ letterSpacing: "0.3em" }}>Our Values</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white">What we stand for</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {VALUES.map((v) => (
              <div key={v.title} className="group text-center">
                <div className="relative inline-flex w-[96px] h-[96px] items-center justify-center mb-6">
                  <div className="absolute w-[96px] h-[96px] rounded-full border border-scanvault-red/20 animate-neon-pulse" />
                  <div className="absolute w-[76px] h-[76px] rounded-full border border-scanvault-red/30 group-hover:border-scanvault-red/60 transition-colors duration-500" />
                  <div className="absolute w-14 h-14 rounded-full bg-scanvault-red blur-2xl opacity-30 group-hover:opacity-60 transition-opacity duration-500" />
                  <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-scanvault-red to-red-700 flex items-center justify-center z-10 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-red-900/40">
                    <v.icon className="h-7 w-7 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-scanvault-red transition-colors duration-300">{v.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-[240px] mx-auto">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(220,38,38,0.18), transparent 60%)" }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-5">Ready to transform your archives?</h2>
            <p className="text-lg text-gray-400 mb-9">
              Join the many organisations that trust ScanVault with their most important documents.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-scanvault-red hover:bg-red-700 text-white font-semibold px-9 py-4 text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-red-900/40"
              >
                Get a free quote <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full font-semibold px-9 py-4 text-lg text-white transition-all duration-300 hover:bg-white/10"
                style={{ border: "1px solid rgba(255,255,255,0.2)" }}
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
