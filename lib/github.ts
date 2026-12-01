import { GITHUB_USER } from "./projects";

export type Repo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
};

// Fetched at build time, so new public repos show up on every deploy.
export async function getRepos(): Promise<Repo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`,
      { headers: { Accept: "application/vnd.github+json" } }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as Repo[];
    return data.filter((r) => !r.fork);
  } catch {
    return [];
  }
}
