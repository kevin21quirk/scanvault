import { ServicePageLayout } from "@/components/service-page-layout";
import { DollarSign, Calculator, TrendingUp } from "lucide-react";

export default function FinancialDocuments() {
  return (
    <ServicePageLayout
      data={{
        eyebrow: "Specialised Solutions",
        title: "Financial Document Management",
        tagline: "Secure digitalisation and management of invoices, receipts, and all financial records.",
        heroImage: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600&auto=format&fit=crop&q=80",
        bandImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1600&auto=format&fit=crop&q=80",
        bandStat: "24/7",
        bandLabel: "SECURE ACCESS TO RECORDS",
        scene: "index",
        sceneCaption: "Invoice data extracted and indexed automatically",
        introHeading: "Financial Records Digitalisation",
        introParagraphs: [
          "Transform your financial document management with our specialised services. We handle invoices, receipts, bank statements, tax records, and all accounting documentation with the highest security standards.",
          "Our solutions integrate seamlessly with accounting software, ensuring accurate data capture and compliance with financial regulations.",
        ],
        featuresHeading: "Document Types",
        features: [
          { title: "Invoices & Receipts", description: "Automated processing and data extraction" },
          { title: "Bank Statements", description: "Secure digitalisation and archiving" },
          { title: "Tax Documents", description: "Compliant storage for required periods" },
          { title: "Financial Reports", description: "Organised storage and easy retrieval" },
        ],
        benefits: [
          { icon: <DollarSign className="h-8 w-8" />, title: "Cost Savings", description: "Reduce storage costs and improve financial efficiency." },
          { icon: <Calculator className="h-8 w-8" />, title: "Accounting Integration", description: "Direct integration with popular accounting platforms." },
          { icon: <TrendingUp className="h-8 w-8" />, title: "Audit Support", description: "Quick access to documents for audits and reviews." },
        ],
        ctaHeading: "Modernise Your Financial Records",
        ctaText: "Get started with secure financial document management today.",
      }}
    />
  );
}
