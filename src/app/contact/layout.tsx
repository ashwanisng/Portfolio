import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Ashwani Singh about your app or book a free call. Help with crashing or slow apps, payments, new features and new Flutter apps. Reply within 24 hours.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Ashwani Singh | Book a free call",
    description: "Get help with a crashing or slow app, payments, new features or a new app. Reply within 24 hours.",
    url: "/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
