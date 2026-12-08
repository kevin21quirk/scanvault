import { ServicePageLayout } from "@/components/service-page-layout";
import { Target, BarChart, Workflow } from "lucide-react";

export default function DataCapture() {
  return (
    <ServicePageLayout
      data={{
        eyebrow: "Document Services",
        title: "Data Capture Services",
        tagline: "Extract, validate, and structure data from your documents with intelligent data capture technology.",
        introHeading: "Intelligent Data Capture",
        introParagraphs: [
          "Our advanced data capture services use AI and machine learning to automatically extract key information from your documents. Transform unstructured data into actionable business intelligence.",
          "From invoices and forms to contracts and receipts, we capture the data you need with exceptional accuracy and speed, integrating seamlessly with your existing systems.",
        ],
        featuresHeading: "Capabilities",
        features: [
          { title: "Automated Extraction", description: "AI-powered data extraction from any document type" },
          { title: "Data Validation", description: "Ensure accuracy with automated validation rules" },
          { title: "System Integration", description: "Direct integration with your business systems" },
          { title: "Custom Fields", description: "Capture any data points specific to your needs" },
        ],
        benefits: [
          { icon: <Target className="h-8 w-8" />, title: "High Accuracy", description: "99.9% accuracy rate with intelligent verification processes." },
          { icon: <BarChart className="h-8 w-8" />, title: "Analytics Ready", description: "Structured data perfect for business intelligence and reporting." },
          { icon: <Workflow className="h-8 w-8" />, title: "Workflow Automation", description: "Automate document-based processes and reduce manual data entry." },
        ],
        ctaHeading: "Unlock Your Data's Potential",
        ctaText: "Discover how intelligent data capture can transform your business.",
      }}
    />
  );
}
