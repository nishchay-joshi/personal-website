// Vercel serverless function: returns the repositories pinned on the GitHub profile.
// GitHub only exposes pins through its authenticated GraphQL API, so this reads the
// public profile page instead, which needs no token.

const USERNAME = "nishchay-joshi";

export type PinnedRepo = {
  name: string;
  url: string;
  description: string;
  language: string | null;
};

const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
};

function decode(text: string) {
  return text.replace(/&(amp|lt|gt|quot|#39);/g, (entity) => ENTITIES[entity]).trim();
}

export function parsePinned(html: string): PinnedRepo[] {
  // The first chunk is everything before the first pinned item.
  return html
    .split('class="pinned-item-list-item-content"')
    .slice(1)
    .flatMap((item) => {
      // Pinned gists have no repository link and are skipped.
      const link = item.match(/href="\/([\w.-]+\/([\w.-]+))"[^>]*>\s*<span class="repo">/);
      if (!link) return [];

      const description = item.match(/<p class="pinned-item-desc[^"]*">([\s\S]*?)<\/p>/);
      const language = item.match(/itemprop="programmingLanguage">([^<]+)</);

      return [
        {
          name: link[2],
          url: `https://github.com/${link[1]}`,
          description: decode(description?.[1] ?? ""),
          language: language ? decode(language[1]) : null,
        },
      ];
    });
}

export async function GET() {
  try {
    const response = await fetch(`https://github.com/${USERNAME}`, {
      headers: { "User-Agent": `${USERNAME}-portfolio` },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`GitHub responded with ${response.status}`);

    const repos = parsePinned(await response.text()).slice(0, 6);
    if (repos.length === 0) throw new Error("No pinned repositories found");

    return Response.json(repos, {
      headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
    });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Could not load pinned repositories" },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
