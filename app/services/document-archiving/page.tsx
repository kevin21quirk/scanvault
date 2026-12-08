import { ServicePageLayout } from "@/components/service-page-layout";
import { Archive, Clock, Database } from "lucide-react";

export default function DocumentArchiving() {
  return (
    <ServicePageLayout
      data={{
        eyebrow: "Document Services",
        title: "Document Archiving Services",
        tagline: "Secure, organised, and compliant document archiving solutions for businesses of all sizes.",
        heroImage: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1600&auto=format&fit=crop&q=80",
        bandImage: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1600&auto=format&fit=crop&q=80",
        bandStat: "24/7",
        bandLabel: "MONITORED SECURE STORAGE",
        scene: "collect",
        sceneCaption: "Secure collection with full chain of custody",
        introHeading: "Professional Document Archiving",
        introParagraphs: [
          "Our document archiving services provide secure, long-term storage solutions for your important business records. We ensure compliance with industry regulations while making your archived documents easily accessible when needed.",
          "From physical storage to digital archiving, we offer comprehensive solutions that protect your documents and streamline your information management processes.",
        ],
        featuresHeading: "Key Features",
        features: [
          { title: "Secure Storage", description: "Climate-controlled facilities with 24/7 monitoring" },
          { title: "Compliance Ready", description: "Meet all regulatory requirements" },
          { title: "Easy Retrieval", description: "Quick access to archived documents" },
          { title: "Retention Management", description: "Automated retention schedules" },
        ],
        benefits: [
          { icon: <Archive className="h-8 w-8" />, title: "Organised Storage", description: "Systematic organisation for easy document retrieval and management." },
          { icon: <Clock className="h-8 w-8" />, title: "Long-Term Preservation", description: "Protect your documents for years with proper archiving techniques." },
          { icon: <Database className="h-8 w-8" />, title: "Digital Integration", description: "Seamlessly integrate with your existing document management systems." },
        ],
        ctaHeading: "Secure Your Documents Today",
        ctaText: "Get a free consultation for your document archiving needs.",
      }}
    />
  );
}
