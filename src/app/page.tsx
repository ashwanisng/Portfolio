import fs from "node:fs";
import path from "node:path";
import ClientHomePage, { type DoctorStats } from "./client-page";
import { getGitHubActivity } from "../lib/github";
import { getMediumPosts, type MediumPost } from "../lib/medium";

const LOGO_EXTENSIONS = [".svg", ".png", ".webp"];
const PHOTO_NAMES = ["photo.jpg", "photo.jpeg", "photo.png", "photo.webp"];

// Re-read pub.dev once a day.
const PUB_REVALIDATE_SECONDS = 60 * 60 * 24;

// Client logos are picked up from public/logos/<slug>.(svg|png|webp) at build time.
// A client without a file falls back to a typographic wordmark.
function findClientLogos(): Record<string, string> {
  const dir = path.join(process.cwd(), "public", "logos");
  if (!fs.existsSync(dir)) return {};

  const logos: Record<string, string> = {};
  for (const file of fs.readdirSync(dir)) {
    const ext = path.extname(file).toLowerCase();
    if (LOGO_EXTENSIONS.includes(ext)) {
      logos[path.basename(file, ext)] = `/logos/${file}`;
    }
  }
  return logos;
}

// Drop a square headshot at public/photo.(jpg|jpeg|png|webp) to show it in the hero.
// Without one, the hero keeps the plain "available" dot.
function findPhoto(): string | undefined {
  const name = PHOTO_NAMES.find((file) => fs.existsSync(path.join(process.cwd(), "public", file)));
  return name ? `/${name}` : undefined;
}

async function getJson(url: string): Promise<Record<string, unknown> | undefined> {
  try {
    const res = await fetch(url, {
      next: { revalidate: PUB_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(5000)
    });
    if (!res.ok) return undefined;
    return (await res.json()) as Record<string, unknown>;
  } catch {
    return undefined;
  }
}

// Live numbers for flutter_doctor_ai from pub.dev's public API.
// If pub.dev can't be reached, the section falls back to the version written in the page.
async function getDoctorStats(): Promise<DoctorStats | undefined> {
  const [score, pkg] = await Promise.all([
    getJson("https://pub.dev/api/packages/flutter_doctor_ai/score"),
    getJson("https://pub.dev/api/packages/flutter_doctor_ai")
  ]);
  if (!score) return undefined;

  const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : undefined);
  const latest = pkg?.latest as { version?: unknown } | undefined;

  return {
    version: typeof latest?.version === "string" ? latest.version : undefined,
    points: num(score.grantedPoints),
    maxPoints: num(score.maxPoints),
    likes: num(score.likeCount),
    downloads30Days: num(score.downloadCount30Days)
  };
}

// Shown if Medium's feed can't be reached at build time. Same posts as on medium.com/@ashwanisng (Dec 30, 2026).
const MEDIUM_FALLBACK: MediumPost[] = [
  {
    title: "How I Built an AI-Powered Flutter Analyzer and Published My First Package on pub.dev",
    url: "https://medium.com/@ashwanisng/how-i-built-an-ai-powered-flutter-analyzer-and-published-my-first-package-on-pub-dev-371969b0e2fa",
    date: "2026-02-22T08:23:24.000Z",
    tags: ["ai", "static-analysis", "open-source"],
    excerpt:
      "Flutter's built-in analyzer is great. It catches type errors, enforces lint rules, and keeps your code clean. But after months of code reviews, I noticed it kept missing the same Flutter-specific issues.",
    readMinutes: 5
  },
  {
    title: "My journey at Student Code-in 2020",
    url: "https://medium.com/@ashwanisng/my-journey-at-student-code-in-2020-5832f40ef865",
    date: "2020-09-01T14:14:59.000Z",
    tags: ["opencv", "open-source", "student-code-in"],
    excerpt: "Student Code-in is a global program that helps students grow with open source.",
    image: "https://cdn-images-1.medium.com/max/875/1*okT6BJe8gYCyWMca6zouyA.jpeg",
    readMinutes: 4
  },
  {
    title: "Analyzing The Starbuck Offers",
    url: "https://medium.com/@ashwanisng/analyzing-the-starbuck-offers-4189fef3a8cf",
    date: "2020-08-04T19:27:47.000Z",
    tags: ["starbucks", "data-science", "data-analysis"],
    excerpt: "Udacity Data Science Nanodegree Capstone Project",
    image: "https://cdn-images-1.medium.com/max/875/1*4UVSQzoNrcvXVMBVYfbNUg.jpeg",
    readMinutes: 5
  }
];

export default async function HomePage() {
  const [doctorStats, github, medium] = await Promise.all([
    getDoctorStats(),
    getGitHubActivity("ashwanisng"),
    getMediumPosts("ashwanisng")
  ]);
  return (
    <ClientHomePage
      logos={findClientLogos()}
      photo={findPhoto()}
      doctorStats={doctorStats}
      github={github}
      mediumPosts={(medium.length > 0 ? medium : MEDIUM_FALLBACK).slice(0, 3)}
    />
  );
}
