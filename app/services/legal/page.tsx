import { ServicePageLayout } from "@/components/service-page-layout";
import { Scale, Gavel, FileText } from "lucide-react";

export default function Legal() {
  return (
    <ServicePageLayout
      data={{
        eyebrow: "Industries",
        title: "Legal Document Solutions",
        tagline: "Secure document management for law firms, legal departments, and court systems.",
        heroImage: "https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?w=1600&auto=format&fit=crop&q=80",
        bandImage: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=1600&auto=format&fit=crop&q=80",
        bandStat: "24/7",
        bandLabel: "ACCESS TO CASE FILES",
        scene: "index",
        sceneCaption: "Every case file searchable in seconds",
        introHeading: "Legal Document Management",
        introParagraphs: [
          "Specialised solutions for the legal industry. We handle case files, contracts, court documents, and legal correspondence with the highest security and confidentiality standards.",
          "Our systems provide powerful search capabilities, version control, and audit trails essential for legal practice management.",
        ],
        featuresHeading: "Legal Documents",
        features: [
          { title: "Case Files", description: "Complete case management and organisation" },
          { title: "Contracts & Agreements", description: "Secure storage and version control" },
          { title: "Court Documents", description: "Filings, pleadings, and court records" },
          { title: "Discovery Materials", description: "E-discovery and document review support" },
        ],
        benefits: [
          { icon: <Scale className="h-8 w-8" />, title: "Attorney-Client Privilege", description: "Maintain confidentiality with secure access controls." },
          { icon: <Gavel className="h-8 w-8" />, title: "Court Ready", description: "Documents formatted and organised for court submission." },
          { icon: <FileText className="h-8 w-8" />, title: "E-Discovery Support", description: "Advanced search and document review capabilities." },
        ],
        ctaHeading: "Streamline Your Legal Practice",
        ctaText: "Professional document management built for legal professionals.",
      }}
    />
  );
}
