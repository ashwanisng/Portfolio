// Blog posts, newest first. Used by /blog and the "Latest writing" section on the home page.
export type Post = {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
};

export const posts: Post[] = [
  {
    slug: "build-mvp-no-waste",
    title: "How to build an MVP without wasting six months",
    category: "Product Strategy",
    date: "July 12, 2026",
    readTime: "5 min read",
    excerpt: "Startup velocity defines success. Learn how to scope your MVP, defer technical debt responsibly, and ship within weeks rather than months."
  },
  {
    slug: "when-flutter-right-choice",
    title: "When Flutter is the right choice (and when it isn't)",
    category: "Mobile Architecture",
    date: "June 28, 2026",
    readTime: "6 min read",
    excerpt: "An honest breakdown of cross-platform mobile frameworks. Evaluate the UI, latency, and cost benefits of Flutter for your next product."
  },
  {
    slug: "startup-hiring-mistakes",
    title: "Common mistakes startups make before hiring developers",
    category: "Product Management",
    date: "June 14, 2026",
    readTime: "4 min read",
    excerpt: "Avoid the typical alignment traps. How to structure your specifications, define timelines, and qualify engineering leads before starting code."
  },
  {
    slug: "lessons-shipping-closepitch",
    title: "Lessons from shipping ClosePitch",
    category: "Engineering Retrospective",
    date: "May 20, 2026",
    readTime: "7 min read",
    excerpt: "An engineering review of building an AI-powered sales platform. Caching, JSON validation, microservices boundaries, and AWS deployments."
  },
  {
    slug: "ai-features-improve-ux",
    title: "AI features that actually improve user experience",
    category: "AI & Product Design",
    date: "May 02, 2026",
    readTime: "5 min read",
    excerpt: "Move past chatbot widgets. Learn how to design localized context layers and prompt boundaries that deliver real utility to your users."
  }
];
