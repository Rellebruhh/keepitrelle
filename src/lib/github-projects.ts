import { projects as curatedProjects, type ProjectItem } from "@/data/projects";

const GITHUB_USERNAME = "Rellebruhh";
const EXCLUDED_REPOS = new Set([
  "rellebruhh",
  "keepitrelle",
  "personal-portfolio",
  "backend-assignment-1",
  "renshu",
  "core",
]);

interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
  private?: boolean;
  created_at: string;
  pushed_at: string;
}

export interface MergedProjectsResult {
  items: ProjectItem[];
  liveSynced: boolean;
  syncedNewCount: number;
}

function normalizeGitHubUrl(url: string): string {
  return url
    .trim()
    .toLowerCase()
    .replace(/\.git$/, "")
    .replace(/\/+$/, "");
}

function formatRepoTitle(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function toSafeSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function mapRepoToProjectItem(repo: GitHubRepo): ProjectItem {
  const slug = toSafeSlug(repo.name) || `repo-${repo.id}`;
  const yearSource = repo.pushed_at || repo.created_at;
  const year = yearSource
    ? String(new Date(yearSource).getUTCFullYear())
    : "2026";
  const tagSet = new Set<string>(["Open Source"]);

  if (repo.language) {
    tagSet.add(repo.language);
  }
  for (const topic of repo.topics ?? []) {
    const cleaned = topic.trim();
    if (cleaned) {
      tagSet.add(
        cleaned
          .replace(/-/g, " ")
          .replace(/\b\w/g, (char) => char.toUpperCase()),
      );
    }
  }

  const summary =
    repo.description?.trim() ||
    `Public${repo.language ? ` ${repo.language}` : ""} project on GitHub.`;

  const demo =
    repo.homepage && /^https?:\/\//i.test(repo.homepage.trim())
      ? repo.homepage.trim()
      : undefined;

  return {
    id: `gh-${repo.id}`,
    slug,
    title: formatRepoTitle(repo.name),
    category: "project",
    year,
    role: "Author · Open Source",
    status: "Open Source",
    featured: false,
    source: "github",
    stars: repo.stargazers_count,
    summary,
    description: [],
    highlights: repo.language ? [`Primary language: ${repo.language}.`] : [],
    tags: Array.from(tagSet).slice(0, 5),
    coverImage: {
      src: null,
      alt: `${repo.name} repository`,
    },
    links: {
      github: repo.html_url,
      demo,
    },
  };
}

/**
 * Merges curated portfolio entries (`src/data/projects.ts`) with any newly created
 * public non-fork repositories under `Rellebruhh` via GitHub's REST API.
 * Uses ISR (revalidates every hour) and falls back cleanly if rate-limited or offline.
 */
export async function getMergedProjects(): Promise<MergedProjectsResult> {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "keepitrelle-portfolio",
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated&type=owner`,
      {
        headers,
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 3600 },
      },
    );

    if (!response.ok) {
      return {
        items: curatedProjects,
        liveSynced: false,
        syncedNewCount: 0,
      };
    }

    const repos = (await response.json()) as GitHubRepo[];
    if (!Array.isArray(repos)) {
      return {
        items: curatedProjects,
        liveSynced: false,
        syncedNewCount: 0,
      };
    }

    const repoByUrl = new Map<string, GitHubRepo>();
    for (const repo of repos) {
      repoByUrl.set(normalizeGitHubUrl(repo.html_url), repo);
    }

    const curatedUrls = new Set<string>();
    const enrichedCurated = curatedProjects.map((item) => {
      if (!item.links.github) {
        return { ...item, source: item.source ?? "curated" };
      }

      const normalized = normalizeGitHubUrl(item.links.github);
      curatedUrls.add(normalized);
      const matchedRepo = repoByUrl.get(normalized);

      if (!matchedRepo) {
        return { ...item, source: item.source ?? "curated" };
      }

      return {
        ...item,
        source: item.source ?? "curated",
        stars: matchedRepo.stargazers_count,
      };
    });

    const slugs = new Set(curatedProjects.map((item) => item.slug));
    const autoSyncedItems = repos
      .filter((repo) => {
        if (repo.private || repo.fork || repo.archived) return false;
        const publicText = [
          repo.name,
          repo.description,
          repo.homepage,
          ...(repo.topics ?? []),
        ].join(" ");
        if (
          /fly[ _-]?rank|backend[ _-]assignment[ _-]1|philippine[ _-]geography[ _-]olympiad|(?:\+63|0)9(?:[ -]?\d){9}/i.test(
            publicText,
          )
        )
          return false;
        if (EXCLUDED_REPOS.has(repo.name.toLowerCase())) return false;
        if (curatedUrls.has(normalizeGitHubUrl(repo.html_url))) return false;
        return true;
      })
      .map((repo) => {
        const item = mapRepoToProjectItem(repo);
        while (slugs.has(item.slug)) item.slug += "-" + repo.id;
        slugs.add(item.slug);
        return item;
      });

    return {
      items: [...enrichedCurated, ...autoSyncedItems],
      liveSynced: true,
      syncedNewCount: autoSyncedItems.length,
    };
  } catch {
    return {
      items: curatedProjects,
      liveSynced: false,
      syncedNewCount: 0,
    };
  }
}
