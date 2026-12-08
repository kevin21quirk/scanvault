import { ServicePageLayout } from "@/components/service-page-layout";
import { Heart, FileHeart, Activity } from "lucide-react";

export default function Healthcare() {
  return (
    <ServicePageLayout
      data={{
        eyebrow: "Industries",
        title: "Healthcare Document Solutions",
        tagline: "HIPAA-compliant document management for healthcare providers, hospitals, and medical practices.",
        heroImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1600&auto=format&fit=crop&q=80",
        bandImage: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1600&auto=format&fit=crop&q=80",
        bandStat: "HIPAA",
        bandLabel: "PRIVACY COMPLIANT",
        scene: "scan",
        sceneCaption: "Patient records digitised with care",
        introHeading: "Healthcare Document Management",
        introParagraphs: [
          "Specialised document management solutions for the healthcare industry. We understand the unique challenges of managing patient records, medical charts, and healthcare documentation while maintaining strict HIPAA compliance.",
          "Our secure systems ensure patient confidentiality while providing healthcare professionals with instant access to critical medical information.",
        ],
        featuresHeading: "Healthcare Documents",
        features: [
          { title: "Patient Records", description: "Electronic health records (EHR) integration" },
          { title: "Medical Charts", description: "Digital conversion and secure storage" },
          { title: "Lab Results", description: "Quick access to test results and reports" },
          { title: "Insurance Documents", description: "Claims and billing documentation" },
        ],
        benefits: [
          { icon: <Heart className="h-8 w-8" />, title: "HIPAA Compliant", description: "Full compliance with healthcare privacy regulations." },
          { icon: <FileHeart className="h-8 w-8" />, title: "Patient Privacy", description: "Protect sensitive patient information with encryption." },
          { icon: <Activity className="h-8 w-8" />, title: "EHR Integration", description: "Seamless integration with existing healthcare systems." },
        ],
        ctaHeading: "Modernise Your Healthcare Records",
        ctaText: "Secure, compliant document management for healthcare providers.",
      }}
    />
  );
}
