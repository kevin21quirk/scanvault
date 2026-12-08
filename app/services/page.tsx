import Link from "next/link";
import {
  Users, Building, FileText, DollarSign, Archive, Workflow,
  ScanLine, FolderArchive, RefreshCw, Database, Scale, Heart,
  Landmark, Building2, ArrowRight,
} from "lucide-react";

const GROUPS = [
  {
    label: "Document Services",
    services: [
      { href: "/services/document-scanning", icon: ScanLine, title: "Document Scanning", desc: "High-resolution scanning with OCR searchability for every page." },
      { href: "/services/document-archiving", icon: FolderArchive, title: "Document Archiving", desc: "Secure, compliant long-term storage with instant retrieval." },
      { href: "/services/digital-conversion", icon: RefreshCw, title: "Digital Conversion", desc: "Microfiche, large format and legacy media converted to modern files." },
      { href: "/services/data-capture", icon: Database, title: "Data Capture", desc: "AI-powered extraction that turns documents into structured data." },
    ],
  },
  {
    label: "Specialised Solutions",
    services: [
      { href: "/services/hr-records", icon: Users, title: "HR Records Management", desc: "Employee files, contracts and reviews — digitalised and compliant." },
      { href: "/services/financial-documents", icon: DollarSign, title: "Financial Documents", desc: "Invoices, receipts and accounts with accounting integration." },
      { href: "/services/client-records", icon: FileText, title: "Client Records", desc: "Sensitive client information protected with enterprise security." },
      { href: "/services/compliance", icon: Archive, title: "Compliance Solutions", desc: "Retention, audit trails and disposal that keep you compliant." },
    ],
  },
  {
    label: "Industries",
    services: [
      { href: "/services/healthcare", icon: Heart, title: "Healthcare", desc: "Patient records and medical charts with strict privacy compliance." },
      { href: "/services/legal", icon: Scale, title: "Legal", desc: "Case files, contracts and discovery materials, court-ready." },
      { href: "/services/finance", icon: Landmark, title: "Finance", desc: "Bank-level security for loans, accounts and investment records." },
      { href: "/services/government", icon: Building2, title: "Government", desc: "Public sector records with FOIA-compliant workflows." },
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
      {/* ── Hero ── */}
      <section className="relative min-h-[560px] flex items-center overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=1600&auto=format&fit=crop&q=80"
            alt=""
            className="animate-kenburns w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(5,6,11,0.82) 0%, rgba(5,6,11,0.55) 45%, rgba(5,6,11,0.95) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 30% 40%, rgba(220,38,38,0.18), transparent 60%)" }} />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div
          className="animate-scan-vertical absolute left-0 right-0 h-px z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, transparent 5%, rgba(220,38,38,0.6) 50%, transparent 95%)" }}
        />

        <div className="container mx-auto px-4 relative z-10 py-24">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-semibold uppercase text-scanvault-red mb-6" style={{ letterSpacing: "0.3em", animation: "film-caption 0.7s ease both", textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}>
              Our Services
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6" style={{ animation: "film-caption 0.7s ease 0.1s both", textShadow: "0 4px 24px rgba(0,0,0,0.8)" }}>
              Everything your archive needs, end to end
            </h1>
            <p className="text-lg md:text-xl text-gray-200 leading-relaxed" style={{ animation: "film-caption 0.7s ease 0.2s both", textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}>
              Comprehensive digitalisation and archiving solutions tailored to your organisation's needs.
            </p>
          </div>
        </div>
      </section>

      {/* ── Service directory ── */}
      <section className="relative py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-16">
            {GROUPS.map((group) => (
              <div key={group.label}>
                <div className="flex items-center gap-5 mb-8">
                  <h2 className="text-sm font-bold uppercase text-scanvault-red whitespace-nowrap" style={{ letterSpacing: "0.25em" }}>
                    {group.label}
                  </h2>
                  <div className="h-px flex-1" style={{ background: "linear-gradient(to right, rgba(220,38,38,0.4), transparent)" }} />
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {group.services.map((svc) => (
                    <Link
                      key={svc.href}
                      href={svc.href}
                      className="group relative rounded-2xl p-6 overflow-hidden transition-all duration-500 hover:-translate-y-1"
                      style={{
                        background: "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        boxShadow: "0 4px 24px rgba(0,0,0,0.35)",
                      }}
                    >
                      <div
                        className="absolute top-0 left-0 right-0 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"
                        style={{ background: "linear-gradient(to right, #DC2626, transparent)" }}
                      />
                      <div
                        className="absolute top-0 right-0 w-24 h-24 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                        style={{ background: "radial-gradient(circle at top right, rgba(220,38,38,0.15), transparent 70%)" }}
                      />
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300"
                        style={{ background: "rgba(220,38,38,0.12)", border: "1px solid rgba(220,38,38,0.25)" }}
                      >
                        <svc.icon className="h-6 w-6 text-scanvault-red" />
                      </div>
                      <h3 className="text-base font-bold text-white mb-2 group-hover:text-scanvault-red transition-colors duration-300">
                        {svc.title}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed mb-4">{svc.desc}</p>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-scanvault-red opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        Explore <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process timeline ── */}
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
            <p className="text-sm font-semibold uppercase text-scanvault-red mb-4" style={{ letterSpacing: "0.3em" }}>Our Process</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white">Four steps to a digital archive</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto relative">
            <div
              className="absolute top-[34px] left-[12%] right-[12%] h-px hidden md:block"
              style={{ background: "linear-gradient(to right, transparent, rgba(220,38,38,0.3) 20%, rgba(220,38,38,0.3) 80%, transparent)" }}
            />
            {PROCESS.map((p) => (
              <div key={p.step} className="group text-center relative">
                <div className="relative inline-flex w-[68px] h-[68px] items-center justify-center mb-5">
                  <div className="absolute w-[68px] h-[68px] rounded-full border border-scanvault-red/25 animate-neon-pulse" />
                  <div className="absolute w-12 h-12 rounded-full bg-scanvault-red blur-xl opacity-30 group-hover:opacity-60 transition-opacity duration-500" />
                  <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-scanvault-red to-red-700 flex items-center justify-center z-10 group-hover:scale-110 transition-transform duration-500">
                    <span className="text-white font-bold text-sm">{p.step}</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-scanvault-red transition-colors duration-300">{p.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-[220px] mx-auto">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-full bg-scanvault-red hover:bg-red-700 text-white font-semibold px-8 py-4 text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-red-900/40"
            >
              Get a free quote <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
