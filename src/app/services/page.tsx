import { Metadata } from "next";
import ClientServicesPage from "./client-page";

export const metadata: Metadata = {
  title: { absolute: "Services: Fix, Improve or Build Your App | Ashwani Singh, Senior Flutter Developer" },
  description:
    "App check-ups and crash fixes, payments, live data screens, upgrades for older apps, new Flutter apps, and part-time help. Fixed prices agreed up front.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services: Fix, Improve or Build Your App | Ashwani Singh, Senior Flutter Developer",
    description:
      "App check-ups and crash fixes, payments, live data screens, upgrades for older apps, new Flutter apps, and part-time help. Fixed prices agreed up front.",
    url: "https://ashwanisng.com/services",
  },
  twitter: {
    title: "Services: Fix, Improve or Build Your App | Ashwani Singh, Senior Flutter Developer",
    description:
      "App check-ups and crash fixes, payments, live data screens, upgrades for older apps, new Flutter apps, and part-time help. Fixed prices agreed up front.",
  },
};

export default function ServicesPage() {
  const servicesJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Mobile App Development & Architecture Consulting",
    "provider": {
      "@type": "Person",
      "name": "Ashwani Kumar Singh"
    },
    "areaServed": "Worldwide",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Flutter Engineering Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "MVP Development",
            "description": "Convert product ideas into production-ready Flutter apps in weeks."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Performance Auditing & Re-architecture",
            "description": "Diagnosing latency and memory bottlenecks in native and Flutter codebases."
          }
        }
      ]
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <ClientServicesPage />
    </>
  );
}
