import { Metadata } from "next";
import ClientClosePitchPage from "./client-page";

export const metadata: Metadata = {
  title: { absolute: "ClosePitch Case Study | Ashwani Singh" },
  description:
    "How I built ClosePitch, an AI sales assistant: the Flutter app, the Go services behind it on AWS, and what I learned shipping it myself.",
  alternates: {
    canonical: "/projects/closepitch",
  },
  openGraph: {
    title: "ClosePitch Case Study | Ashwani Singh",
    description:
      "How I built ClosePitch, an AI sales assistant: the Flutter app, the Go services behind it on AWS, and what I learned shipping it myself.",
    url: "https://ashwanisng.com/projects/closepitch",
  },
  twitter: {
    title: "ClosePitch Case Study | Ashwani Singh",
    description:
      "How I built ClosePitch, an AI sales assistant: the Flutter app, the Go services behind it on AWS, and what I learned shipping it myself.",
  },
};

export default function ClosePitchPage() {
  const closepitchJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": "ClosePitch AI Sales Platform Case Study",
    "author": {
      "@type": "Person",
      "name": "Ashwani Kumar Singh"
    },
    "description": "Case study of building and scaling ClosePitch, an AI-powered sales platform built with Flutter, Go, and AWS.",
    "url": "https://ashwanisng.com/projects/closepitch"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(closepitchJsonLd) }}
      />
      <ClientClosePitchPage />
    </>
  );
}
