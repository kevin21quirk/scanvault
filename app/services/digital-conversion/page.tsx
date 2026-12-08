import { ServicePageLayout } from "@/components/service-page-layout";
import { RefreshCw, FileDigit, Layers } from "lucide-react";

export default function DigitalConversion() {
  return (
    <ServicePageLayout
      data={{
        eyebrow: "Document Services",
        title: "Digital Conversion Services",
        tagline: "Convert all your legacy formats into modern, accessible digital files with our expert conversion services.",
        heroImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1600&auto=format&fit=crop&q=80",
        bandImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&auto=format&fit=crop&q=80",
        bandStat: "99.9%",
        bandLabel: "QUALITY-CHECKED CONVERSIONS",
        scene: "scan",
        sceneCaption: "Legacy formats converted to modern digital files",
        introHeading: "Complete Digital Conversion",
        introParagraphs: [
          "Transform outdated formats into modern digital files. We handle microfiche, microfilm, blueprints, large-format documents, and legacy electronic formats with precision and care.",
          "Our digital conversion services ensure your valuable information remains accessible and usable for years to come, regardless of changing technology standards.",
        ],
        featuresHeading: "What We Convert",
        features: [
          { title: "Microfiche & Microfilm", description: "High-quality digital conversion" },
          { title: "Large Format Documents", description: "Blueprints, maps, and technical drawings" },
          { title: "Legacy Electronic Files", description: "Old database and document formats" },
          { title: "Audio & Video Media", description: "Cassettes, VHS, and other formats" },
        ],
        benefits: [
          { icon: <RefreshCw className="h-8 w-8" />, title: "Format Migration", description: "Seamlessly migrate from obsolete formats to modern standards." },
          { icon: <FileDigit className="h-8 w-8" />, title: "Quality Assurance", description: "Rigorous quality checks ensure perfect conversion results." },
          { icon: <Layers className="h-8 w-8" />, title: "Batch Processing", description: "Efficient handling of large-scale conversion projects." },
        ],
        ctaHeading: "Modernise Your Archives",
        ctaText: "Contact us for a free assessment of your digital conversion needs.",
      }}
    />
  );
}
