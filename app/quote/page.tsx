"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle, Phone, Mail, Clock } from "lucide-react";
import { StatusModal } from "@/components/status-modal";

const inputCls =
  "mt-1.5 bg-white/5 border-white/15 text-white placeholder:text-gray-500 focus-visible:ring-scanvault-red focus-visible:border-scanvault-red/50 h-11";

const WHY = [
  { title: "Fast Response", desc: "We respond to all quotes within 24 hours" },
  { title: "Competitive Pricing", desc: "Best value for professional document services" },
  { title: "Secure & Compliant", desc: "Enterprise-grade security and full compliance" },
  { title: "Expert Team", desc: "Experienced professionals handling your documents" },
];

export default function Quote() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", company: "", service: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const handleModalClose = () => setStatus("idle");

  return (
    <div className="flex flex-col" style={{ background: "#05060b" }}>
      <StatusModal status={status === "sending" ? null : status === "idle" ? null : status} type="quote" onClose={handleModalClose} />

      {/* ── Hero ── */}
      <section className="relative min-h-[440px] flex items-center overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1600&auto=format&fit=crop&q=80"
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

        <div className="container mx-auto px-4 relative z-10 py-16 text-center">
          <p className="text-sm font-semibold uppercase text-scanvault-red mb-5" style={{ letterSpacing: "0.3em", animation: "film-caption 0.7s ease both", textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}>
            Free Quote
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-5" style={{ animation: "film-caption 0.7s ease 0.1s both", textShadow: "0 4px 24px rgba(0,0,0,0.8)" }}>
            Get your free quote
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto" style={{ animation: "film-caption 0.7s ease 0.2s both", textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}>
            Fill out the form below and we&apos;ll contact you within 24 hours (Mon–Fri 6am–6pm)
          </p>
        </div>
      </section>

      {/* ── Form + side panels ── */}
      <section className="relative py-14">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-start">
            {/* Form panel */}
            <div
              className="rounded-3xl p-8"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)",
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
              }}
            >
              <div className="h-[2px] w-full rounded-full mb-7 -mt-2" style={{ background: "linear-gradient(to right, #DC2626, transparent)" }} />
              <h2 className="text-2xl font-bold text-white mb-6">Request information</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-gray-300">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className={inputCls}
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-gray-300">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className={inputCls}
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-gray-300">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className={inputCls}
                  />
                </div>

                <div>
                  <Label htmlFor="company" className="text-gray-300">Company Name</Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className={inputCls}
                  />
                </div>

                <div>
                  <Label htmlFor="service" className="text-gray-300">Service Required *</Label>
                  <select
                    id="service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    required
                    className="w-full mt-1.5 px-3 h-11 rounded-md bg-white/5 border border-white/15 text-white focus:outline-none focus:ring-2 focus:ring-scanvault-red focus:border-scanvault-red/50 text-sm [&>option]:bg-gray-900"
                  >
                    <option value="">Select a service...</option>
                    <option value="document-scanning">Document Scanning</option>
                    <option value="document-archiving">Document Archiving</option>
                    <option value="hr-records">HR Records Management</option>
                    <option value="financial-docs">Financial Documents</option>
                    <option value="client-records">Client Records</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="message" className="text-gray-300">Additional Information</Label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full mt-1.5 px-3 py-2.5 rounded-md bg-white/5 border border-white/15 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-scanvault-red focus:border-scanvault-red/50 text-sm"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full bg-scanvault-red hover:bg-red-700 text-white py-6 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-red-900/40 disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Request Free Quote"}
                </Button>
              </form>
            </div>

            {/* Side panels */}
            <div className="space-y-6">
              <div
                className="rounded-3xl p-8 relative overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, rgba(220,38,38,0.18) 0%, rgba(220,38,38,0.04) 100%)",
                  border: "1px solid rgba(220,38,38,0.32)",
                  boxShadow: "0 8px 40px rgba(220,38,38,0.1)",
                }}
              >
                <div
                  className="absolute top-0 right-0 w-48 h-48 pointer-events-none"
                  style={{ background: "radial-gradient(circle at top right, rgba(220,38,38,0.22), transparent 70%)" }}
                />
                <h3 className="text-2xl font-bold text-white mb-7">Why choose ScanVault?</h3>
                <ul className="space-y-5">
                  {WHY.map((w) => (
                    <li key={w.title} className="flex items-start gap-4 group">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300"
                        style={{ background: "rgba(220,38,38,0.2)", border: "1px solid rgba(220,38,38,0.4)" }}
                      >
                        <CheckCircle className="h-4 w-4 text-scanvault-red" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">{w.title}</p>
                        <p className="text-sm text-gray-400 mt-0.5">{w.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="rounded-3xl p-8"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
                }}
              >
                <h3 className="text-xl font-bold text-white mb-4">Need help?</h3>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                  Our team is ready to answer any questions you may have about our services.
                </p>
                <div className="space-y-4">
                  <a href="tel:+447359969266" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                    <Phone className="h-4 w-4 text-scanvault-red" />
                    <span className="text-sm">+44 7359 969266</span>
                  </a>
                  <a href="mailto:info@scanvault.co.uk" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                    <Mail className="h-4 w-4 text-scanvault-red" />
                    <span className="text-sm">info@scanvault.co.uk</span>
                  </a>
                  <div className="flex items-center gap-3 text-gray-300">
                    <Clock className="h-4 w-4 text-scanvault-red" />
                    <span className="text-sm">Mon-Fri, 9am-5pm</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
