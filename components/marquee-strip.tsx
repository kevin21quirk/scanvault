import React from "react";

const DEFAULT_ITEMS = [
  "Secure Collection",
  "High-Speed Scanning",
  "OCR Indexing",
  "GDPR Compliant",
  "Encrypted Delivery",
  "Certified Shredding",
  "SharePoint Ready",
  "24/7 Access",
];

export function MarqueeStrip({ items = DEFAULT_ITEMS }: { items?: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="relative py-6 overflow-hidden" style={{ borderTop: "1px solid rgba(255,255,255,0.08)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
      <div className="animate-marquee flex whitespace-nowrap w-max">
        {row.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-6 pr-6">
            <span
              className="font-bold uppercase text-white/25"
              style={{ fontSize: "clamp(1.4rem, 3vw, 2.4rem)", letterSpacing: "0.08em" }}
            >
              {item}
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-scanvault-red/60 inline-block" />
          </span>
        ))}
      </div>
    </div>
  );
}
