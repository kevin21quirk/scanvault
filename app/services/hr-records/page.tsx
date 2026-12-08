import { ServicePageLayout } from "@/components/service-page-layout";
import { Users, Lock, FileText } from "lucide-react";

export default function HRRecords() {
  return (
    <ServicePageLayout
      data={{
        eyebrow: "Specialised Solutions",
        title: "HR Records Management",
        tagline: "Secure, compliant, and organised management of all your human resources documentation.",
        heroImage: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600&auto=format&fit=crop&q=80",
        bandImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1600&auto=format&fit=crop&q=80",
        bandStat: "GDPR",
        bandLabel: "COMPLIANT BY DESIGN",
        scene: "deliver",
        sceneCaption: "Secure delivery into your HR systems",
        introHeading: "Professional HR Document Management",
        introParagraphs: [
          "Streamline your HR operations with our comprehensive records management solution. From employee files to contracts, performance reviews to training records, we digitalise and organise everything.",
          "Our secure system ensures GDPR compliance while providing instant access to critical HR information when you need it most.",
        ],
        featuresHeading: "What We Manage",
        features: [
          { title: "Employee Files", description: "Complete personnel records and documentation" },
          { title: "Contracts & Agreements", description: "Employment contracts and legal documents" },
          { title: "Performance Reviews", description: "Appraisals and evaluation records" },
          { title: "Training Records", description: "Certifications and development documentation" },
        ],
        benefits: [
          { icon: <Users className="h-8 w-8" />, title: "Employee Self-Service", description: "Secure portal for employees to access their own records." },
          { icon: <Lock className="h-8 w-8" />, title: "GDPR Compliant", description: "Full compliance with data protection regulations." },
          { icon: <FileText className="h-8 w-8" />, title: "Audit Ready", description: "Complete audit trails and reporting capabilities." },
        ],
        ctaHeading: "Streamline Your HR Operations",
        ctaText: "Discover how our HR records management can transform your department.",
      }}
    />
  );
}
