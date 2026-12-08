"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Phone, Linkedin, ArrowRight } from "lucide-react";
import { StatusModal } from "@/components/status-modal";
import Link from "next/link";

const inputCls =
  "mt-1.5 bg-white/5 border-white/15 text-white placeholder:text-gray-500 focus-visible:ring-scanvault-red focus-visible:border-scanvault-red/50 h-11";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const handleModalClose = () => setStatus("idle");

  return (
    <div className="flex flex-col" style={{ background: "#05060b" }}>
      <StatusModal status={status === "sending" ? null : status === "idle" ? null : status} type="contact" onClose={handleModalClose} />

      {/* ── Hero ── */}
      <section className="relative min-h-[440px] flex items-center overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&auto=format&fit=crop&q=80"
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

        <div className="container mx-auto px-4 relative z-10 py-20 text-center">
          <p className="text-sm font-semibold uppercase text-scanvault-red mb-5" style={{ letterSpacing: "0.3em", animation: "film-caption 0.7s ease both", textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}>
            Contact Us
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-5" style={{ animation: "film-caption 0.7s ease 0.1s both", textShadow: "0 4px 24px rgba(0,0,0,0.8)" }}>
            Let&apos;s talk about your archive
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto" style={{ animation: "film-caption 0.7s ease 0.2s both", textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}>
            Get in touch with our team. We&apos;re here to help with all your document management needs.
          </p>
        </div>
      </section>

      {/* ── Form + info ── */}
      <section className="relative py-16">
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
              <h2 className="text-2xl font-bold text-white mb-6">Send us a message</h2>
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
                  <Label htmlFor="phone" className="text-gray-300">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={inputCls}
                  />
                </div>

                <div>
                  <Label htmlFor="subject" className="text-gray-300">Subject *</Label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                    className={inputCls}
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-gray-300">Message *</Label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full mt-1.5 px-3 py-2.5 rounded-md bg-white/5 border border-white/15 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-scanvault-red focus:border-scanvault-red/50 text-sm"
                    placeholder="How can we help you?"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full bg-scanvault-red hover:bg-red-700 text-white py-6 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-red-900/40 disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send Message"}
                </Button>
              </form>
            </div>

            {/* Info panels */}
            <div className="space-y-6">
              <div
                className="rounded-3xl p-8"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
                }}
              >
                <h3 className="text-2xl font-bold text-white mb-7">Contact information</h3>
                <div className="space-y-6">
                  <a href="tel:+447359969266" className="flex items-start gap-4 group">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                      style={{ background: "rgba(220,38,38,0.12)", border: "1px solid rgba(220,38,38,0.28)" }}
                    >
                      <Phone className="h-5 w-5 text-scanvault-red" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-0.5">Phone</h4>
                      <p className="text-gray-400">+44 7359 969266</p>
                      <p className="text-sm text-gray-600">Mon-Fri, 9am-5pm</p>
                    </div>
                  </a>

                  <a href="mailto:info@scanvault.co.uk" className="flex items-start gap-4 group">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                      style={{ background: "rgba(220,38,38,0.12)", border: "1px solid rgba(220,38,38,0.28)" }}
                    >
                      <Mail className="h-5 w-5 text-scanvault-red" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-0.5">Email</h4>
                      <p className="text-gray-400">info@scanvault.co.uk</p>
                      <p className="text-sm text-gray-600">We&apos;ll respond within 24 hours</p>
                    </div>
                  </a>

                  <a
                    href="https://www.linkedin.com/company/scanvault-limited/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                      style={{ background: "rgba(220,38,38,0.12)", border: "1px solid rgba(220,38,38,0.28)" }}
                    >
                      <Linkedin className="h-5 w-5 text-scanvault-red" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-0.5">LinkedIn</h4>
                      <p className="text-gray-400">ScanVault Limited</p>
                      <p className="text-sm text-gray-600">Follow us for updates</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Quote CTA */}
              <div
                className="rounded-3xl p-8 relative overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, rgba(220,38,38,0.2) 0%, rgba(220,38,38,0.05) 100%)",
                  border: "1px solid rgba(220,38,38,0.35)",
                  boxShadow: "0 8px 40px rgba(220,38,38,0.12)",
                }}
              >
                <div
                  className="absolute top-0 right-0 w-40 h-40 pointer-events-none"
                  style={{ background: "radial-gradient(circle at top right, rgba(220,38,38,0.25), transparent 70%)" }}
                />
                <h3 className="text-2xl font-bold text-white mb-3">Ready to get started?</h3>
                <p className="text-gray-300 mb-6">
                  Request a free quote and discover how ScanVault can transform your document management.
                </p>
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-2 rounded-full bg-scanvault-red hover:bg-red-700 text-white font-semibold px-7 py-3.5 transition-all duration-300 hover:scale-105 shadow-lg shadow-red-900/40"
                >
                  Get free quote <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
