import { ServicePageLayout } from "@/components/service-page-layout";
import { FileText, Zap, Shield } from "lucide-react";

export default function DocumentScanning() {
  return (
    <ServicePageLayout
      data={{
        eyebrow: "Document Services",
        title: "Document Scanning Services",
        tagline: "Transform your paper documents into searchable, secure digital files with our professional scanning services.",
        heroImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600&auto=format&fit=crop&q=80",
        bandImage: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1600&auto=format&fit=crop&q=80",
        bandStat: "600 DPI",
        bandLabel: "HIGH-RESOLUTION SCANNING",
        scene: "scan",
        sceneCaption: "Paper in — searchable digital files out",
        introHeading: "Professional Document Scanning",
        introParagraphs: [
          "Our state-of-the-art document scanning services convert your physical documents into high-quality digital files. We handle everything from single-page documents to large-scale archiving projects with precision and care.",
          "Using advanced OCR (Optical Character Recognition) technology, we ensure your scanned documents are fully searchable and easily accessible, saving you time and improving efficiency.",
        ],
        featuresHeading: "Key Features",
        features: [
          { title: "High-Resolution Scanning", description: "Up to 600 DPI for crystal-clear images" },
          { title: "OCR Technology", description: "Full-text searchability for all documents" },
          { title: "Multiple Formats", description: "PDF, TIFF, JPEG, and more" },
          { title: "Secure Processing", description: "Confidential handling of sensitive documents" },
        ],
        benefits: [
          { icon: <FileText className="h-8 w-8" />, title: "Save Space", description: "Eliminate bulky filing cabinets and free up valuable office space for your business." },
          { icon: <Zap className="h-8 w-8" />, title: "Instant Access", description: "Find any document in seconds with powerful search capabilities and organised filing." },
          { icon: <Shield className="h-8 w-8" />, title: "Enhanced Security", description: "Protect sensitive information with encrypted digital storage and access controls." },
        ],
        ctaHeading: "Ready to Go Digital?",
        ctaText: "Get a free quote for your document scanning project today.",
      }}
    />
  );
}
