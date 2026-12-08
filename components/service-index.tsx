"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

export interface IndexService {
  href: string;
  title: string;
  desc: string;
  image: string;
}

export interface IndexGroup {
  label: string;
  services: IndexService[];
}

export function ServiceIndex({ groups }: { groups: IndexGroup[] }) {
  const flat = groups.flatMap((g) => g.services);
  const [active, setActive] = useState(flat[0]?.image ?? "");
  const [visible, setVisible] = useState(false);

  return (
    <div className="grid lg:grid-cols-12 gap-10">
      {/* ── Index rows ── */}
      <div className="lg:col-span-7 space-y-14">
        {groups.map((group) => (
          <div key={group.label}>
            <Reveal>
              <div className="flex items-baseline gap-5 mb-4">
                <h2 className="text-xs font-bold uppercase text-scanvault-red whitespace-nowrap" style={{ letterSpacing: "0.25em" }}>
                  {group.label}
                </h2>
                <div className="h-px flex-1" style={{ background: "linear-gradient(to right, rgba(220,38,38,0.4), transparent)" }} />
              </div>
            </Reveal>

            <div>
              {group.services.map((svc, i) => (
                <Reveal key={svc.href} delay={i * 60}>
                  <Link
                    href={svc.href}
                    onMouseEnter={() => { setActive(svc.image); setVisible(true); }}
                    onMouseLeave={() => setVisible(false)}
                    className="group grid grid-cols-12 gap-3 items-baseline py-6 md:py-7 border-b border-white/10 hover:border-scanvault-red/50 transition-colors duration-500"
                  >
                    <span className="col-span-2 md:col-span-1 text-scanvault-red/50 group-hover:text-scanvault-red font-mono text-sm transition-colors duration-500">
                      {svc.title.slice(0, 2).toUpperCase()}
                    </span>
                    <div className="col-span-9 md:col-span-9">
                      <h3 className="text-2xl md:text-4xl font-bold text-white group-hover:translate-x-2 transition-transform duration-500 tracking-tight">
                        {svc.title}
                      </h3>
                      <p className="text-gray-500 text-sm md:text-base mt-1.5 leading-relaxed max-w-lg">
                        {svc.desc}
                      </p>
                    </div>
                    <div className="col-span-1 md:col-span-2 flex justify-end">
                      <ArrowUpRight className="h-6 w-6 text-gray-600 group-hover:text-scanvault-red group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500" />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ── Sticky image preview ── */}
      <div className="hidden lg:block lg:col-span-5">
        <div className="sticky top-28 h-[70vh] rounded-3xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
          {flat.map((svc) => (
            <img
              key={svc.href}
              src={svc.image}
              alt=""
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
              style={{ opacity: (visible ? active : flat[0]?.image) === svc.image ? 1 : 0 }}
            />
          ))}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "linear-gradient(to top, rgba(5,6,11,0.6) 0%, transparent 50%)" }}
          />
          <div
            className="animate-scan-vertical absolute left-0 right-0 h-px z-10 pointer-events-none"
            style={{ background: "linear-gradient(to right, transparent 5%, rgba(220,38,38,0.7) 50%, transparent 95%)" }}
          />
        </div>
      </div>
    </div>
  );
}
