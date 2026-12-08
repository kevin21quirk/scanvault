import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceIndex, IndexGroup } from "@/components/service-index";
import { Reveal } from "@/components/reveal";
import { ParallaxImage } from "@/components/parallax-image";
import { VideoHeroBackground } from "@/components/video-hero";
import { ProcessFilm } from "@/components/process-film";
import { MarqueeStrip } from "@/components/marquee-strip";

const U = "https://images.unsplash.com/";
const Q = "?w=1200&auto=format&fit=crop&q=80";

const GROUPS: IndexGroup[] = [
  {
    label: "Document Services",
    services: [
      { href: "/services/document-scanning", title: "Document Scanning", desc: "High-resolution scanning with OCR searchability for every page.", image: U + "photo-1454165804606-c3d57bc86b40" + Q },
      { href: "/services/document-archiving", title: "Document Archiving", desc: "Secure, compliant long-term storage with instant retrieval.", image: U + "photo-1507842217343-583bb7270b66" + Q },
      { href: "/services/digital-conversion", title: "Digital Conversion", desc: "Microfiche, large format and legacy media converted to modern files.", image: U + "photo-1558494949-ef010cbdcc31" + Q },
      { href: "/services/data-capture", title: "Data Capture", desc: "AI-powered extraction that turns documents into structured data.", image: U + "photo-1460925895917-afdab827c52f" + Q },
    ],
  },
  {
    label: "Specialised Solutions",
    services: [
      { href: "/services/hr-records", title: "HR Records Management", desc: "Employee files, contracts and reviews — digitalised and compliant.", image: U + "photo-1521791136064-7986c2920216" + Q },
      { href: "/services/financial-documents", title: "Financial Documents", desc: "Invoices, receipts and accounts with accounting integration.", image: U + "photo-1554224155-6726b3ff858f" + Q },
      { href: "/services/client-records", title: "Client Records", desc: "Sensitive client information protected with enterprise security.", image: U + "photo-1600880292203-757bb62b4baf" + Q },
      { href: "/services/compliance", title: "Compliance Solutions", desc: "Retention, audit trails and disposal that keep you compliant.", image: U + "photo-1450101499163-c8848c66ca85" + Q },
    ],
  },
  {
    label: "Industries",
    services: [
      { href: "/services/healthcare", title: "Healthcare", desc: "Patient records and medical charts with strict privacy compliance.", image: U + "photo-1576091160399-112ba8d25d1d" + Q },
      { href: "/services/legal", title: "Legal", desc: "Case files, contracts and discovery materials, court-ready.", image: U + "photo-1479142506502-19b3a3b7ff33" + Q },
      { href: "/services/finance", title: "Finance", desc: "Bank-level security for loans, accounts and investment records.", image: U + "photo-1611974789855-9c2a0a7236a3" + Q },
      { href: "/services/government", title: "Government", desc: "Public sector records with FOIA-compliant workflows.", image: U + "photo-1486406146926-c627a92ad1ab" + Q },
    ],
  },
];

const PROCESS = [
  { step: "01", title: "Consultation", desc: "We assess your needs and design a tailored solution." },
  { step: "02", title: "Digitalisation", desc: "Secure scanning and processing of your documents." },
  { step: "03", title: "Organisation", desc: "Intelligent categorisation and workflow setup." },
  { step: "04", title: "Delivery", desc: "Access your digital archive through our secure portal." },
];

export default function Services() {
  return (
    <div className="flex flex-col" style={{ background: "#05060b" }}>
      {/* ── Full-bleed video hero ── */}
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
                  Our Services
                </p>
              </div>
            </Reveal>
            <Reveal delay={120} y={30}>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tight mb-6" style={{ textShadow: "0 4px 30px rgba(0,0,0,0.7)" }}>
                Everything your archive needs, end to end
              </h1>
            </Reveal>
            <Reveal delay={240} y={24}>
              <p className="text-lg md:text-2xl text-gray-300 max-w-2xl leading-relaxed" style={{ textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}>
                Comprehensive digitalisation and archiving solutions tailored to your organisation's needs.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Marquee strip ── */}
      <MarqueeStrip />

      {/* ── Service index — hover rows with sticky image preview ── */}
      <section className="relative py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <ServiceIndex groups={GROUPS} />
          </div>
        </div>
      </section>

      {/* ── Animated process film ── */}
      <ProcessFilm />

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
                maxWidth: "22ch",
              }}
            >
              From paper chaos to searchable order — in four steps.
            </p>
          </Reveal>
        </div>
      </ParallaxImage>

      {/* ── Process — editorial numbered rows ── */}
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
                <span className="text-scanvault-red font-bold text-sm" style={{ letterSpacing: "0.3em" }}>04</span>
                <span className="text-gray-600 uppercase text-sm font-semibold" style={{ letterSpacing: "0.3em" }}>Our Process</span>
                <span className="flex-1 h-px" style={{ background: "linear-gradient(to right, rgba(255,255,255,0.15), transparent)" }} />
              </div>
            </Reveal>

            <div className="grid md:grid-cols-4 gap-12 md:gap-8">
              {PROCESS.map((p, i) => (
                <Reveal key={p.step} delay={i * 120}>
                  <div className="group">
                    <div
                      className="font-bold text-scanvault-red/20 group-hover:text-scanvault-red/50 transition-colors duration-700 leading-none select-none mb-6"
                      style={{ fontSize: "clamp(3.5rem, 6vw, 5.5rem)" }}
                    >
                      {p.step}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">{p.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{p.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={300}>
              <div className="mt-20 text-center">
                <Link
                  href="/quote"
                  className="group inline-flex items-center gap-3 rounded-full bg-scanvault-red hover:bg-red-700 text-white font-semibold px-10 py-5 text-xl transition-all duration-300 hover:scale-105 shadow-2xl shadow-red-900/50"
                >
                  Get a free quote
                  <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-scanvault-red to-transparent opacity-50" />
      </section>
    </div>
  );
}
