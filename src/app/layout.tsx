import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import QuickChat from "../components/QuickChat";
import ScrollObserver from "../components/ScrollObserver";
import FirebaseAnalyticsProvider from "../components/FirebaseAnalyticsProvider";

const BASE_URL = "https://ashwanisng.com";

// Load Google Fonts
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Ashwani Singh | Freelance Flutter Developer for iPhone & Android Apps",
    template: "%s | Ashwani Singh",
  },
  description:
    "Hire a senior Flutter developer from India to fix app crashes and bugs, add payments, speed up slow apps or build a new iPhone and Android app. Fixed prices, reply within 24 hours.",
  metadataBase: new URL(BASE_URL),
  manifest: "/manifest.json",
  keywords: [
    "Flutter developer",
    "mobile app developer",
    "cross-platform app development",
    "Flutter engineer India",
    "Go backend developer",
    "AWS mobile developer",
    "freelance Flutter developer",
    "mobile product engineer",
    "AI mobile app developer",
  ],
  authors: [{ name: "Ashwani Kumar Singh", url: BASE_URL }],
  creator: "Ashwani Kumar Singh",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Ashwani Singh",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Ashwani Singh | Senior Flutter Developer",
    description:
      "Hire a senior Flutter developer from India to fix app crashes and bugs, add payments, speed up slow apps or build a new iPhone and Android app. Fixed prices, reply within 24 hours.",
    url: BASE_URL,
    siteName: "Ashwani Singh",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ashwani Singh, Senior Flutter Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashwani Singh | Senior Flutter Developer",
    description:
      "Hire a senior Flutter developer from India to fix app crashes and bugs, add payments, speed up slow apps or build a new iPhone and Android app. Fixed prices, reply within 24 hours.",
    images: ["/og-image.png"],
    creator: "@ashwanisng",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ashwani Kumar Singh",
    jobTitle: "Senior Flutter Developer",
    url: BASE_URL,
    email: "ashwanicena5@gmail.com",
    image: `${BASE_URL}/og-image.png`,
    sameAs: [
      "https://linkedin.com/in/ashwanisng",
      "https://github.com/ashwanisng",
      "https://medium.com/@ashwanisng",
    ],
    knowsAbout: [
      "Flutter",
      "Dart",
      "Go",
      "AWS",
      "Firebase",
      "Mobile App Development",
      "Cross-Platform Development",
      "AI Integration",
    ],
    worksFor: {
      "@type": "Organization",
      name: "HDFC Securities",
    },
  };

  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="theme-dark-body">
        <Suspense fallback={null}>
          <FirebaseAnalyticsProvider />
        </Suspense>
        <ScrollObserver />
        <Header />
        <main className="main-content-layout">{children}</main>
        <Footer />
        <QuickChat />
      </body>
    </html>
  );
}
