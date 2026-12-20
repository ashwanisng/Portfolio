import { Metadata } from "next";
import ClientProjectsPage from "./client-page";

export const metadata: Metadata = {
  title: { absolute: "Case Studies | Ashwani Singh, Flutter Developer" },
  description:
    "Case studies of iPhone and Android apps I've shipped, including Right Hands, SOCTR, Hudle and Mr. Milkman: the problem, what I built and the results.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Case Studies | Ashwani Singh, Flutter Developer",
    description:
      "Case studies of iPhone and Android apps I've shipped, including Right Hands, SOCTR, Hudle and Mr. Milkman: the problem, what I built and the results.",
    url: "https://ashwanisng.com/projects",
  },
  twitter: {
    title: "Case Studies | Ashwani Singh, Flutter Developer",
    description:
      "Case studies of iPhone and Android apps I've shipped, including Right Hands, SOCTR, Hudle and Mr. Milkman: the problem, what I built and the results.",
  },
};

export default function ProjectsPage() {
  const projectsJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Case Studies of Mobile Products Shipped",
    "description": "List of production-ready mobile apps delivered for HDFC, Hudle, and MrMilkMan.",
    "url": "https://ashwanisng.com/projects"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsJsonLd) }}
      />
      <ClientProjectsPage />
    </>
  );
}
