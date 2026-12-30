// Reads Ashwani's Medium posts from the public RSS feed on the server, once a day.

export type MediumPost = {
  title: string;
  url: string;
  date: string; // ISO date
  tags: string[];
  excerpt: string;
  image?: string;
  readMinutes: number;
};

const REVALIDATE_SECONDS = 60 * 60 * 24;

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .trim();

const stripTags = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

const pick = (item: string, tag: string) => {
  const m = item.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return m ? decode(m[1]) : "";
};

// Exported for tests: turns the RSS XML into posts, newest first, without repeated titles.
export function parseMediumFeed(xml: string): MediumPost[] {
  const posts: MediumPost[] = [];
  const seen = new Set<string>();

  for (const [, item] of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const title = pick(item, "title");
    const link = pick(item, "link");
    const date = new Date(pick(item, "pubDate"));
    if (!title || !link.startsWith("https://medium.com/") || Number.isNaN(date.getTime())) continue;

    const key = title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (seen.has(key)) continue; // Medium keeps re-published drafts as separate items
    seen.add(key);

    const content = pick(item, "content:encoded");
    const text = stripTags(content);
    // First real paragraph: skip italic-only lines such as an opening quote
    const paras = Array.from(content.matchAll(/<p>([\s\S]*?)<\/p>/g)).map((m) => m[1].trim());
    const lead = paras.find((p) => !/^<em>[\s\S]*<\/em>$/.test(p) && stripTags(p).length > 30) ?? paras[0] ?? text;
    const firstPara = stripTags(lead);
    const image = content.match(/<img[^>]+src="(https:\/\/cdn-images-1\.medium\.com\/[^"]+)"/)?.[1];
    const tags = Array.from(item.matchAll(/<category>([\s\S]*?)<\/category>/g))
      .map((m) => decode(m[1]))
      .filter(Boolean)
      .slice(0, 3);

    posts.push({
      title,
      url: link.split("?")[0],
      date: date.toISOString(),
      tags,
      excerpt: firstPara.length > 160 ? `${firstPara.slice(0, 157).trimEnd()}…` : firstPara,
      image,
      readMinutes: Math.max(1, Math.round(text.split(" ").length / 230))
    });
  }

  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getMediumPosts(user: string): Promise<MediumPost[]> {
  try {
    const res = await fetch(`https://medium.com/feed/@${user}`, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(6000)
    });
    if (!res.ok) return [];
    return parseMediumFeed(await res.text());
  } catch {
    return [];
  }
}
