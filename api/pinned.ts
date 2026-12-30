// Vercel serverless function: returns the repositories pinned on the GitHub profile.
// GitHub only exposes pins through its authenticated GraphQL API, so this reads the
// public profile page instead, which needs no token.
// This website's own repository is never listed. If it is pinned, the most
// recently pushed public repository that isn't pinned takes its place.

const USERNAME = "nishchay-joshi";
const HIDDEN_REPO = "personal-website";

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

async function request(url: string) {
  const response = await fetch(url, {
    headers: { "User-Agent": `${USERNAME}-portfolio` },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`GitHub responded with ${response.status}`);
  return response;
}

type ApiRepo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  fork: boolean;
  archived: boolean;
  size: number;
};

async function findLatestRepo(exclude: PinnedRepo[]): Promise<PinnedRepo | undefined> {
  const response = await request(
    `https://api.github.com/users/${USERNAME}/repos?type=owner&sort=pushed&per_page=100`,
  );
  const repos = (await response.json()) as ApiRepo[];
  const skipped = [HIDDEN_REPO, USERNAME, ...exclude.map((repo) => repo.name)].map((name) =>
    name.toLowerCase(),
  );

  const latest = repos.find(
    (repo) =>
      !repo.fork && !repo.archived && repo.size > 0 && !skipped.includes(repo.name.toLowerCase()),
  );

  return (
    latest && {
      name: latest.name,
      url: latest.html_url,
      description: latest.description ?? "",
      language: latest.language,
    }
  );
}

export async function GET() {
  try {
    const response = await request(`https://github.com/${USERNAME}`);

    const pinned = parsePinned(await response.text()).slice(0, 6);
    if (pinned.length === 0) throw new Error("No pinned repositories found");

    const repos = pinned.filter((repo) => repo.url !== `https://github.com/${USERNAME}/${HIDDEN_REPO}`);
    let maxAge = 3600;

    if (repos.length < pinned.length) {
      try {
        const latest = await findLatestRepo(pinned);
        if (latest) repos.push(latest);
      } catch (error) {
        // Still show the other pins, and try again soon.
        console.error(error);
        maxAge = 300;
      }
    }

    return Response.json(repos, {
      headers: { "Cache-Control": `public, s-maxage=${maxAge}, stale-while-revalidate=86400` },
    });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Could not load pinned repositories" },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
