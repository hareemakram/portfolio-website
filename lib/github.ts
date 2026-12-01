import { GITHUB_ACCOUNTS } from "./projects";

export type Repo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  owner: { login: string };
};

// Fetched at build time from every account, so new public repos appear on each deploy.
export async function getRepos(): Promise<Repo[]> {
  const all = await Promise.all(
    GITHUB_ACCOUNTS.map(async (user) => {
      try {
        const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, {
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!res.ok) return [];
        return ((await res.json()) as Repo[]).filter((r) => !r.fork);
      } catch {
        return [];
      }
    })
  );
  return all.flat().sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at));
}
