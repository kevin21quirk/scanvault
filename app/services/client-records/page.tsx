import { ServicePageLayout } from "@/components/service-page-layout";
import { UserCheck, Shield, FolderLock } from "lucide-react";

export default function ClientRecords() {
  return (
    <ServicePageLayout
      data={{
        eyebrow: "Specialised Solutions",
        title: "Client Records Management",
        tagline: "Secure, organised management of sensitive client information with enterprise-level protection.",
        heroImage: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600&auto=format&fit=crop&q=80",
        bandImage: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1600&auto=format&fit=crop&q=80",
        bandStat: "GDPR",
        bandLabel: "DATA PROTECTION COMPLIANT",
        scene: "deliver",
        sceneCaption: "Encrypted delivery with role-based access",
        introHeading: "Secure Client Information Management",
        introParagraphs: [
          "Protect your clients' sensitive information with our secure document management system. We handle contracts, correspondence, project files, and all client-related documentation with the highest security standards.",
          "Our solutions ensure quick access to client information while maintaining strict confidentiality and compliance with data protection regulations.",
        ],
        featuresHeading: "What We Secure",
        features: [
          { title: "Client Contracts", description: "Agreements and legal documentation" },
          { title: "Correspondence", description: "Emails, letters, and communications" },
          { title: "Project Files", description: "Deliverables and project documentation" },
          { title: "Personal Information", description: "Confidential client data" },
        ],
        benefits: [
          { icon: <UserCheck className="h-8 w-8" />, title: "Client Portal", description: "Secure client access to their own documents." },
          { icon: <Shield className="h-8 w-8" />, title: "Data Protection", description: "Enterprise-grade encryption and security measures." },
          { icon: <FolderLock className="h-8 w-8" />, title: "Access Control", description: "Granular permissions and role-based access." },
        ],
        ctaHeading: "Protect Your Client Relationships",
        ctaText: "Secure client records management that builds trust.",
      }}
    />
  );
}
