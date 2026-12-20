import { Metadata } from "next";
import ClientAboutPage from "./client-page";

export const metadata: Metadata = {
  title: { absolute: "About Me | Ashwani Singh, Senior Flutter Developer" },
  description:
    "Learn about my journey as a Senior Flutter Developer, engineering principles, and professional timeline scaling Flutter applications for startups.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Me | Ashwani Singh, Senior Flutter Developer",
    description:
      "Learn about my journey as a Senior Flutter Developer, engineering principles, and professional timeline scaling Flutter applications for startups.",
    url: "https://ashwanisng.com/about",
  },
  twitter: {
    title: "About Me | Ashwani Singh, Senior Flutter Developer",
    description:
      "Learn about my journey as a Senior Flutter Developer, engineering principles, and professional timeline scaling Flutter applications for startups.",
  },
};

export default function AboutPage() {
  const profileJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "mainEntity": {
      "@type": "Person",
      "name": "Ashwani Kumar Singh",
      "jobTitle": "Senior Flutter Developer",
      "knowsAbout": ["Flutter", "Go", "AWS", "Mobile Development", "Mobile UX Architecture"]
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />
      <ClientAboutPage />
    </>
  );
}
