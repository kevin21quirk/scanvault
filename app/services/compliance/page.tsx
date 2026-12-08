import { ServicePageLayout } from "@/components/service-page-layout";
import { FileCheck, Scale, ShieldCheck } from "lucide-react";

export default function Compliance() {
  return (
    <ServicePageLayout
      data={{
        eyebrow: "Specialised Solutions",
        title: "Compliance Solutions",
        tagline: "Ensure regulatory compliance with our comprehensive document management and retention solutions.",
        heroImage: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1600&auto=format&fit=crop&q=80",
        bandImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&auto=format&fit=crop&q=80",
        bandStat: "GDPR",
        bandLabel: "HIPAA · SOX · ISO READY",
        scene: "shred",
        sceneCaption: "Certified destruction with full audit trail",
        introHeading: "Regulatory Compliance Management",
        introParagraphs: [
          "Navigate complex regulatory requirements with confidence. Our compliance solutions ensure your document management meets all industry standards including GDPR, HIPAA, SOX, and more.",
          "Automated retention schedules, audit trails, and secure disposal processes keep you compliant while reducing administrative burden.",
        ],
        featuresHeading: "Compliance Standards",
        features: [
          { title: "GDPR Compliance", description: "Full data protection compliance" },
          { title: "Industry Standards", description: "HIPAA, SOX, ISO certifications" },
          { title: "Retention Policies", description: "Automated document lifecycle management" },
          { title: "Audit Support", description: "Complete audit trails and reporting" },
        ],
        benefits: [
          { icon: <FileCheck className="h-8 w-8" />, title: "Automated Compliance", description: "Automated processes ensure continuous compliance." },
          { icon: <Scale className="h-8 w-8" />, title: "Legal Protection", description: "Protect your organisation from regulatory penalties." },
          { icon: <ShieldCheck className="h-8 w-8" />, title: "Risk Mitigation", description: "Reduce compliance risks with proven systems." },
        ],
        ctaHeading: "Stay Compliant with Confidence",
        ctaText: "Let us handle your compliance requirements while you focus on your business.",
      }}
    />
  );
}
