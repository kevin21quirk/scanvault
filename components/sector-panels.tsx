"use client";

import React, { memo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PANELS = [
  {
    tag: "HR Solutions",
    title: "Human Resources Management",
    text: "Digitalise and organise employee files, contracts, and personnel documentation with military-grade security and instant accessibility.",
    words: "Secure • Compliant • Accessible",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&auto=format&fit=crop&q=80",
    href: "/services/hr-records",
  },
  {
    tag: "Admin Solutions",
    title: "Administrative Excellence",
    text: "Transform policies, procedures, and operational documents into a streamlined digital workflow that enhances efficiency.",
    words: "Organised • Efficient • Smart",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&auto=format&fit=crop&q=80",
    href: "/services/document-archiving",
  },
  {
    tag: "Client Records",
    title: "Client Data Protection",
    text: "Secure management of sensitive client information with enterprise-level encryption and compliance standards.",
    words: "Protected • Private • Professional",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&auto=format&fit=crop&q=80",
    href: "/services/client-records",
  },
];

function SectorPanelsInner() {
  const [active, setActive] = useState(0);

  return (
    <section data-sidebar-theme="dark" className="relative py-24 overflow-hidden" style={{ background: "#07080f" }}>
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mb-12">
          <p className="text-sm font-semibold uppercase text-scanvault-red mb-4" style={{ letterSpacing: "0.3em" }}>Who we work with</p>
          <h2 className="text-4xl md:text-6xl font-bold text-white">Built around the records you actually hold</h2>
        </div>

        <div className="flex flex-col md:flex-row gap-3 md:h-[560px]">
          {PANELS.map((panel, i) => {
            const open = i === active;
            return (
              <div
                key={panel.title}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className="relative overflow-hidden rounded-3xl cursor-pointer"
                style={{
                  flexGrow: open ? 5 : 1,
                  flexBasis: 0,
                  minHeight: open ? 420 : 110,
                  transition: "flex-grow 0.7s cubic-bezier(0.22, 0.61, 0.36, 1), min-height 0.7s cubic-bezier(0.22, 0.61, 0.36, 1)",
                  border: open ? "1px solid rgba(220,38,38,0.5)" : "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <img
                  src={panel.image}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ transform: open ? "scale(1.05)" : "scale(1.2)", filter: open ? "none" : "grayscale(1) brightness(0.5)", transition: "transform 1.2s ease, filter 0.7s ease" }}
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(5,6,11,0.95) 0%, rgba(5,6,11,0.5) 45%, rgba(5,6,11,0.1) 100%)" }} />

                <div className="absolute top-6 left-6 text-sm font-bold text-white/70">{String(i + 1).padStart(2, "0")}</div>

                <button
                  type="button"
                  onFocus={() => setActive(i)}
                  aria-expanded={open}
                  className="absolute bottom-6 left-6 text-left text-xl font-bold text-white whitespace-nowrap"
                  style={{ opacity: open ? 0 : 1, transition: "opacity 0.3s ease", pointerEvents: open ? "none" : "auto" }}
                  tabIndex={open ? -1 : 0}
                >
                  {panel.tag}
                </button>

                <div
                  className="absolute inset-x-0 bottom-0 p-6 md:p-10"
                  style={{
                    opacity: open ? 1 : 0,
                    transform: open ? "translateY(0)" : "translateY(24px)",
                    transition: open ? "opacity 0.5s ease 0.25s, transform 0.5s ease 0.25s" : "opacity 0.2s ease, transform 0.2s ease",
                    pointerEvents: open ? "auto" : "none",
                  }}
                >
                  <p className="text-sm font-semibold text-scanvault-red mb-3">{panel.tag}</p>
                  <h3 className="text-3xl md:text-5xl font-bold text-white mb-4 max-w-xl">{panel.title}</h3>
                  <p className="text-base md:text-lg text-gray-300 max-w-xl mb-5">{panel.text}</p>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link href={panel.href} tabIndex={open ? 0 : -1} className="inline-flex items-center gap-2 text-white font-semibold border-b-2 border-scanvault-red pb-1 hover:text-scanvault-red transition-colors">
                      Find out more <ArrowRight className="h-4 w-4" />
                    </Link>
                    <span className="text-sm text-gray-400">{panel.words}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export const SectorPanels = memo(SectorPanelsInner);
