import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "App check-ups and crash fixes, payments, live data screens, upgrades for older apps, new Flutter apps, and part-time help. Fixed prices agreed up front.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | Ashwani Singh — Flutter & Mobile Engineering",
    description: "Help for iPhone and Android apps: fix crashes, add payments, speed things up, or build something new.",
    url: "/services",
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
