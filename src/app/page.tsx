import fs from "node:fs";
import path from "node:path";
import ClientHomePage, { type DoctorStats } from "./client-page";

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

export default async function HomePage() {
  const doctorStats = await getDoctorStats();
  return <ClientHomePage logos={findClientLogos()} photo={findPhoto()} doctorStats={doctorStats} />;
}
