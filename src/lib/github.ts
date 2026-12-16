const api = "https://api.github.com/repos/databridge-labs/databridge";
export type RepoMetadata = {
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  license: { spdx_id: string } | null;
};
export type Release = {
  tag_name: string;
  name: string | null;
  html_url: string;
  published_at: string;
  body: string | null;
  assets: { name: string; browser_download_url: string }[];
};
export type Contributor = {
  login: string;
  avatar_url: string;
  html_url: string;
};
export async function github<T>(suffix = ""): Promise<T | null> {
  try {
    const response = await fetch(api + suffix, {
      headers: {
        Accept: "application/vnd.github+json",
        ...(process.env.GITHUB_TOKEN
          ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
          : {}),
      },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(3500),
    });
    return response.ok ? ((await response.json()) as T) : null;
  } catch {
    return null;
  }
}
