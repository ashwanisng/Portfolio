import { Metadata } from "next";
import ClientBlogPage from "./client-page";
import { getMediumPosts } from "../../lib/medium";

export const metadata: Metadata = {
  title: { absolute: "Blog: Flutter and App Tips | Ashwani Singh" },
  description:
    "Articles and tutorials on mobile engineering, startup product strategy, Flutter architecture practices, and scaling mobile apps.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog: Flutter and App Tips | Ashwani Singh",
    description:
      "Articles and tutorials on mobile engineering, startup product strategy, Flutter architecture practices, and scaling mobile apps.",
    url: "https://ashwanisng.com/blog",
  },
  twitter: {
    title: "Blog: Flutter and App Tips | Ashwani Singh",
    description:
      "Articles and tutorials on mobile engineering, startup product strategy, Flutter architecture practices, and scaling mobile apps.",
  },
};

export default async function BlogPage() {
  // Latest Medium posts, cached the same way as on the home page; the section hides if the feed is empty
  const medium = await getMediumPosts("ashwanisng");
  return <ClientBlogPage mediumPosts={medium.slice(0, 3)} />;
}
