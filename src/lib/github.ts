// Reads a year of public GitHub activity on the server, once a day.
// GitHub serves the profile's contribution calendar as plain HTML, so no token is needed.

export type ContributionDay = { date: string; count: number; level: number };
export type GitHubActivity = {
  user: string;
  total: number;
  days: ContributionDay[];
  followers?: number;
  publicRepos?: number;
};

const REVALIDATE_SECONDS = 60 * 60 * 24;

async function getText(url: string, accept: string): Promise<string | undefined> {
  try {
    const res = await fetch(url, {
      headers: { Accept: accept },
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(6000)
    });
    return res.ok ? await res.text() : undefined;
  } catch {
    return undefined;
  }
}

// Exported for tests: turns GitHub's calendar HTML into days.
export function parseContributions(html: string): { total?: number; days: ContributionDay[] } {
  // Each day is a <td data-date="…" data-level="0-4" id="contribution-day-component-…">,
  // and its count is in a <tool-tip for="that id">N contributions on …</tool-tip>.
  const counts = new Map<string, number>();
  for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const n = m[2].match(/^\s*([\d,]+)\s+contribution/);
    counts.set(m[1], n ? Number(n[1].replace(/,/g, "")) : 0);
  }

  const days: ContributionDay[] = [];
  for (const m of html.matchAll(/<td\b[^>]*>/g)) {
    const tag = m[0];
    const date = tag.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
    if (!date) continue;
    const level = Number(tag.match(/\bdata-level="(\d)"/)?.[1] ?? 0);
    const id = tag.match(/\bid="([^"]+)"/)?.[1];
    // Older markup put the count on the cell itself
    const inline = tag.match(/\bdata-count="(\d+)"/)?.[1];
    const count = inline !== undefined ? Number(inline) : id ? counts.get(id) ?? 0 : 0;
    days.push({ date, count, level });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));

  const heading = html.match(/([\d,]+)\s+contributions?\s+in the last year/);
  const total = heading ? Number(heading[1].replace(/,/g, "")) : undefined;
  return { total, days };
}

// Exported for tests: reads the JSON from github-contributions-api.jogruber.de, a public mirror of the same calendar.
export function parseContributionsJson(json: string): { total?: number; days: ContributionDay[] } {
  try {
    const data = JSON.parse(json) as {
      total?: { lastYear?: unknown };
      contributions?: { date?: unknown; count?: unknown; level?: unknown }[];
    };
    const days = (data.contributions ?? [])
      .filter((d) => typeof d.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d.date as string))
      .map((d) => ({
        date: d.date as string,
        count: typeof d.count === "number" ? d.count : 0,
        level: typeof d.level === "number" ? Math.max(0, Math.min(4, d.level)) : 0
      }))
      .sort((a, b) => a.date.localeCompare(b.date));
    const total = typeof data.total?.lastYear === "number" ? data.total.lastYear : undefined;
    return { total, days };
  } catch {
    return { days: [] };
  }
}

// GitHub's own calendar first; if GitHub refuses the build server or its markup changes, the public mirror.
async function getCalendar(user: string): Promise<{ total?: number; days: ContributionDay[] } | undefined> {
  const html = await getText(`https://github.com/users/${user}/contributions`, "text/html");
  if (html) {
    const parsed = parseContributions(html);
    if (parsed.days.length >= 300) return parsed;
  }
  const json = await getText(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`, "application/json");
  if (json) {
    const parsed = parseContributionsJson(json);
    if (parsed.days.length >= 300) return parsed;
  }
  return undefined; // no full year from either source, so the section stays hidden
}

export async function getGitHubActivity(user: string): Promise<GitHubActivity | undefined> {
  const [calendar, profile] = await Promise.all([
    getCalendar(user),
    getText(`https://api.github.com/users/${user}`, "application/vnd.github+json")
  ]);
  if (!calendar) return undefined;

  const { total, days } = calendar;

  let followers: number | undefined;
  let publicRepos: number | undefined;
  if (profile) {
    try {
      const p = JSON.parse(profile) as { followers?: unknown; public_repos?: unknown };
      if (typeof p.followers === "number") followers = p.followers;
      if (typeof p.public_repos === "number") publicRepos = p.public_repos;
    } catch {
      // Profile numbers are optional
    }
  }

  return {
    user,
    total: total ?? days.reduce((sum, d) => sum + d.count, 0),
    days,
    followers,
    publicRepos
  };
}
