import { ServicePageLayout } from "@/components/service-page-layout";
import { Landmark, PieChart, CreditCard } from "lucide-react";

export default function Finance() {
  return (
    <ServicePageLayout
      data={{
        eyebrow: "Industries",
        title: "Finance Industry Solutions",
        tagline: "Secure document management for banks, financial institutions, and investment firms.",
        heroImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1600&auto=format&fit=crop&q=80",
        bandImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&auto=format&fit=crop&q=80",
        bandStat: "SOX",
        bandLabel: "COMPLIANCE READY",
        scene: "deliver",
        sceneCaption: "Bank-level encrypted delivery",
        introHeading: "Financial Document Management",
        introParagraphs: [
          "Specialised solutions for the financial services industry. We handle loan documents, account records, compliance documentation, and all financial paperwork with bank-level security.",
          "Our systems meet all regulatory requirements including SOX, Basel III, and other financial industry standards while providing efficient document workflows.",
        ],
        featuresHeading: "Financial Documents",
        features: [
          { title: "Loan Documentation", description: "Applications, agreements, and closing documents" },
          { title: "Account Records", description: "Customer accounts and transaction history" },
          { title: "Compliance Files", description: "Regulatory filings and audit documentation" },
          { title: "Investment Records", description: "Portfolio documentation and reports" },
        ],
        benefits: [
          { icon: <Landmark className="h-8 w-8" />, title: "Bank-Level Security", description: "Military-grade encryption and security protocols." },
          { icon: <PieChart className="h-8 w-8" />, title: "Regulatory Compliance", description: "Meet SOX, Basel III, and all financial regulations." },
          { icon: <CreditCard className="h-8 w-8" />, title: "Customer Data Protection", description: "Secure handling of sensitive financial information." },
        ],
        ctaHeading: "Secure Your Financial Documents",
        ctaText: "Enterprise document management for financial institutions.",
      }}
    />
  );
}
