import { ServicePageLayout } from "@/components/service-page-layout";
import { Building2, ShieldCheck, FileKey } from "lucide-react";

export default function Government() {
  return (
    <ServicePageLayout
      data={{
        eyebrow: "Industries",
        title: "Government Document Solutions",
        tagline: "Secure, compliant document management for government agencies and public sector organisations.",
        heroImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&auto=format&fit=crop&q=80",
        bandImage: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1600&auto=format&fit=crop&q=80",
        bandStat: "FOIA",
        bandLabel: "COMPLIANT WORKFLOWS",
        scene: "collect",
        sceneCaption: "Secure public records collection",
        introHeading: "Government Document Management",
        introParagraphs: [
          "Specialised solutions for government agencies and public sector organisations. We understand the unique requirements of public records management, FOIA compliance, and government security standards.",
          "Our systems meet all government compliance requirements while improving public access to information and streamlining administrative processes.",
        ],
        featuresHeading: "Government Records",
        features: [
          { title: "Public Records", description: "FOIA-compliant document management" },
          { title: "Administrative Files", description: "Internal government documentation" },
          { title: "Classified Documents", description: "Secure handling of sensitive information" },
          { title: "Historical Archives", description: "Long-term preservation of government records" },
        ],
        benefits: [
          { icon: <Building2 className="h-8 w-8" />, title: "Public Sector Expertise", description: "Specialised knowledge of government requirements." },
          { icon: <ShieldCheck className="h-8 w-8" />, title: "Security Clearance", description: "Cleared personnel for handling sensitive documents." },
          { icon: <FileKey className="h-8 w-8" />, title: "FOIA Compliance", description: "Streamlined processes for public information requests." },
        ],
        ctaHeading: "Modernise Government Records",
        ctaText: "Secure, compliant document management for the public sector.",
      }}
    />
  );
}
