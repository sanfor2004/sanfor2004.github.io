/**
 * Stars, people and last change of each app, read from GitHub every time the site is built (the deploy workflow
 * also runs once a day). No picture is copied: each face comes from the person's GitHub profile.
 * `saved` is used when GitHub cannot be reached, for example without internet.
 */
export interface Person { login: string; commits: number; avatar: string; url: string }
export interface RepoFacts { stars: number; updated: string; people: Person[] }

const owner = 'sanfor2004';
const me = (commits: number): Person[] => [{ login: owner, commits, avatar: 'https://avatars.githubusercontent.com/u/87047408?v=4&s=96', url: `https://github.com/${owner}` }];
const saved: Record<string, RepoFacts> = {
  RR_Roulette_Community: { stars: 1, updated: '2026-12-30', people: me(9) },
  '360vision': { stars: 1, updated: '2026-09-24', people: me(16) },
  'mint-woodland-pet': { stars: 0, updated: '2026-09-05', people: me(10) },
  XGS: { stars: 61, updated: '2024-01-07', people: me(46) },
  XCVE: { stars: 1, updated: '2023-07-23', people: me(9) },
};

const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
const get = async (path: string) => {
  const res = await fetch(`https://api.github.com/repos/${owner}/${path}`, { headers, signal: AbortSignal.timeout(6000) });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  return res.json();
};

const load = async (repo: string): Promise<RepoFacts> => {
  try {
    const [info, people] = await Promise.all([get(repo), get(`${repo}/contributors?per_page=24`)]);
    return {
      stars: info.stargazers_count,
      updated: info.pushed_at.slice(0, 10),
      people: people
        .filter((p: { type: string }) => p.type === 'User') // no bots
        .map((p: { login: string; contributions: number; avatar_url: string; html_url: string }) => ({ login: p.login, commits: p.contributions, avatar: `${p.avatar_url}&s=96`, url: p.html_url })),
    };
  } catch (e) {
    console.warn(`[github] ${repo}: using the saved numbers (${(e as Error).message})`);
    return saved[repo];
  }
};

const cache = new Map<string, Promise<RepoFacts>>();
export const repoFacts = (repo: string) => {
  if (!cache.has(repo)) cache.set(repo, load(repo));
  return cache.get(repo)!;
};
