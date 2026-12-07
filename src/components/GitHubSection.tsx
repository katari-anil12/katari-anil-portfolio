import { useEffect, useState } from 'react';
import { ArrowUpRight, GitBranch, Github, RefreshCw, Star } from 'lucide-react';
import { Reveal } from './Reveal';
import { GITHUB_ACHIEVEMENTS, PERSONAL_INFO, type AchievementItem } from '../data/portfolio';

interface GitHubUser {
  login: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
}

interface GitHubEvent {
  id: string;
  type: string;
  repo: {
    name: string;
  };
  created_at: string;
}

function formatDate(dateStr: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(dateStr));
  } catch {
    return dateStr;
  }
}

function formatEventType(type: string): string {
  switch (type) {
    case 'PushEvent':
      return 'Pushed commits to';
    case 'CreateEvent':
      return 'Created repository or branch in';
    case 'PullRequestEvent':
      return 'Pull request activity in';
    case 'WatchEvent':
      return 'Starred';
    case 'ForkEvent':
      return 'Forked';
    default:
      return `${type.replace(/Event$/, '')} in`;
  }
}

function AchievementEmblem({ id }: { id: AchievementItem['id'] }) {
  if (id === 'pull-shark') {
    return (
      <svg viewBox="0 0 40 40" className="h-10 w-10" fill="none" aria-hidden="true">
        <circle
          cx="20"
          cy="20"
          r="19"
          className="fill-[#0071E3]/[0.08] stroke-[#0071E3]/30 dark:fill-[#3B82F6]/[0.14] dark:stroke-[#60A5FA]/35"
          strokeWidth="1"
        />
        <path
          d="M14 13v14M26 17v10M14 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm0-10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-12 2c4 0 8 2 12 6"
          className="stroke-[#0071E3] dark:stroke-[#60A5FA]"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (id === 'yolo') {
    return (
      <svg viewBox="0 0 40 40" className="h-10 w-10" fill="none" aria-hidden="true">
        <circle
          cx="20"
          cy="20"
          r="19"
          className="fill-[#1D1D1F]/[0.05] stroke-black/15 dark:fill-white/[0.08] dark:stroke-white/20"
          strokeWidth="1"
        />
        <path
          d="M13 21.5 18 26.5 28 14.5"
          className="stroke-[#1D1D1F] dark:stroke-[#F5F5F7]"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" className="h-10 w-10" fill="none" aria-hidden="true">
      <circle
        cx="20"
        cy="20"
        r="19"
        className="fill-[#0071E3]/[0.08] stroke-[#0071E3]/30 dark:fill-[#3B82F6]/[0.14] dark:stroke-[#60A5FA]/35"
        strokeWidth="1"
      />
      <path
        d="M21.5 10.5 13.5 21h6l-1 8.5L26.5 19h-6l1-8.5Z"
        className="stroke-[#0071E3] dark:stroke-[#60A5FA]"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GitHubSection() {
  const [status, setStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHubProfile() {
      setStatus('loading');
      try {
        const username = PERSONAL_INFO.githubUsername;
        const [userRes, reposRes, eventsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, { signal: controller.signal }),
          fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=6`, {
            signal: controller.signal,
          }),
          fetch(`https://api.github.com/users/${username}/events/public?per_page=5`, {
            signal: controller.signal,
          }),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API unavailable');
        }

        const userData = (await userRes.json()) as GitHubUser;
        const reposData = (await reposRes.json()) as GitHubRepo[];
        const eventsData = eventsRes.ok ? ((await eventsRes.json()) as GitHubEvent[]) : [];

        setUser(userData);
        setRepos(Array.isArray(reposData) ? reposData.slice(0, 6) : []);
        setEvents(Array.isArray(eventsData) ? eventsData.slice(0, 5) : []);
        setStatus('ready');
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setStatus('fallback');
      }
    }

    loadGitHubProfile();
    return () => controller.abort();
  }, [reloadTick]);

  return (
    <section
      id="github"
      className="border-b border-black/[0.06] py-20 sm:py-24 dark:border-white/[0.07]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Part E: Live GitHub Activity */}
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#0071E3] dark:text-[#60A5FA]">
                GitHub Activity
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1D1D1F] sm:text-4xl dark:text-[#F5F5F7] [text-wrap:balance]">
                Live public repository feed.
              </h2>
              <p className="mt-3 text-base text-[#6E6E73] dark:text-[#A1A1AA]">
                Retrieved directly from the public GitHub API for{' '}
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#1D1D1F] underline decoration-black/20 underline-offset-4 hover:decoration-[#0071E3] dark:text-[#F5F5F7] dark:decoration-white/25"
                >
                  @{PERSONAL_INFO.githubUsername}
                </a>
                .
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setReloadTick((t) => t + 1)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-black/[0.1] bg-white px-4 py-2 text-xs font-medium text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7] dark:border-white/[0.12] dark:bg-[#141417] dark:text-[#F5F5F7] dark:hover:bg-[#1C1C21] whitespace-nowrap shrink-0"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${status === 'loading' ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>Refresh</span>
              </button>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#1D1D1F] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0071E3] dark:bg-[#F5F5F7] dark:text-[#09090B] dark:hover:bg-[#3B82F6] dark:hover:text-white whitespace-nowrap shrink-0"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub Profile</span>
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10">
            {status === 'loading' && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {[0, 1, 2].map((item) => (
                  <div
                    key={item}
                    className="h-36 animate-pulse rounded-2xl border border-black/[0.07] bg-[#F5F5F7] p-6 dark:border-white/[0.08] dark:bg-[#141417]"
                  />
                ))}
              </div>
            )}

            {status === 'fallback' && (
              <div className="rounded-2xl border border-black/[0.08] bg-[#F5F5F7] p-6 sm:p-8 dark:border-white/[0.09] dark:bg-[#121215]">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                      Public GitHub feed temporarily unavailable
                    </h3>
                    <p className="mt-1 text-sm text-[#6E6E73] dark:text-[#A1A1AA]">
                      Live statistics could not be loaded right now (API rate limit or network
                      restriction). You can view all repositories and activity directly on GitHub.
                    </p>
                  </div>
                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0071E3] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0062C4] dark:bg-[#3B82F6] whitespace-nowrap shrink-0"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}

            {status === 'ready' && user && (
              <div className="space-y-8">
                {/* Verified Live Summary Strip */}
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div className="rounded-2xl border border-black/[0.08] bg-white p-5 dark:border-white/[0.09] dark:bg-[#121215]">
                    <p className="text-xs text-[#6E6E73] dark:text-[#98989F]">Public Repositories</p>
                    <p className="mt-2 font-display text-2xl font-semibold text-[#1D1D1F] tabular-nums dark:text-[#F5F5F7]">
                      {user.public_repos}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-black/[0.08] bg-white p-5 dark:border-white/[0.09] dark:bg-[#121215]">
                    <p className="text-xs text-[#6E6E73] dark:text-[#98989F]">Followers</p>
                    <p className="mt-2 font-display text-2xl font-semibold text-[#1D1D1F] tabular-nums dark:text-[#F5F5F7]">
                      {user.followers}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-black/[0.08] bg-white p-5 dark:border-white/[0.09] dark:bg-[#121215]">
                    <p className="text-xs text-[#6E6E73] dark:text-[#98989F]">Following</p>
                    <p className="mt-2 font-display text-2xl font-semibold text-[#1D1D1F] tabular-nums dark:text-[#F5F5F7]">
                      {user.following}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-black/[0.08] bg-white p-5 dark:border-white/[0.09] dark:bg-[#121215]">
                    <p className="text-xs text-[#6E6E73] dark:text-[#98989F]">Member Since</p>
                    <p className="mt-2 font-display text-2xl font-semibold text-[#1D1D1F] tabular-nums dark:text-[#F5F5F7]">
                      {new Date(user.created_at).getFullYear()}
                    </p>
                  </div>
                </div>

                {/* Recently Pushed Repositories + Recent Events */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="rounded-2xl border border-black/[0.08] bg-white p-6 lg:col-span-7 dark:border-white/[0.09] dark:bg-[#121215]">
                    <div className="flex items-center justify-between border-b border-black/[0.06] pb-4 dark:border-white/[0.07]">
                      <h3 className="font-display text-base font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        Recently Updated Repositories
                      </h3>
                      <span className="font-mono text-xs text-[#6E6E73] tabular-nums dark:text-[#98989F]">
                        {repos.length} shown
                      </span>
                    </div>

                    <ul className="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
                      {repos.map((repo) => (
                        <li key={repo.id} className="py-3.5 first:pt-4 last:pb-0">
                          <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                              <a
                                href={repo.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 font-display text-sm font-medium text-[#1D1D1F] transition-colors hover:text-[#0071E3] dark:text-[#F5F5F7] dark:hover:text-[#60A5FA]"
                              >
                                <GitBranch className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
                                <span className="truncate">{repo.name}</span>
                              </a>
                              {repo.description && (
                                <p className="mt-1 line-clamp-1 text-xs text-[#6E6E73] dark:text-[#98989F]">
                                  {repo.description}
                                </p>
                              )}
                            </div>

                            <div className="flex items-center gap-3 text-xs text-[#6E6E73] tabular-nums shrink-0 dark:text-[#98989F]">
                              {repo.language && <span>{repo.language}</span>}
                              {repo.stargazers_count > 0 && (
                                <span className="inline-flex items-center gap-1">
                                  <Star className="h-3 w-3" aria-hidden="true" />
                                  {repo.stargazers_count}
                                </span>
                              )}
                              <span className="hidden sm:inline">{formatDate(repo.pushed_at)}</span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-black/[0.08] bg-white p-6 lg:col-span-5 dark:border-white/[0.09] dark:bg-[#121215]">
                    <div className="flex items-center justify-between border-b border-black/[0.06] pb-4 dark:border-white/[0.07]">
                      <h3 className="font-display text-base font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        Public Event Stream
                      </h3>
                      <span className="font-mono text-xs text-[#6E6E73] dark:text-[#98989F]">
                        GitHub Events
                      </span>
                    </div>

                    {events.length > 0 ? (
                      <ul className="mt-4 space-y-4">
                        {events.map((ev) => (
                          <li
                            key={ev.id}
                            className="border-b border-black/[0.05] pb-3 text-sm last:border-b-0 last:pb-0 dark:border-white/[0.06]"
                          >
                            <p className="text-[#1D1D1F] dark:text-[#F5F5F7]">
                              {formatEventType(ev.type)}{' '}
                              <span className="font-mono text-xs text-[#0071E3] dark:text-[#60A5FA]">
                                {ev.repo.name}
                              </span>
                            </p>
                            <p className="mt-1 text-xs text-[#6E6E73] tabular-nums dark:text-[#98989F]">
                              {formatDate(ev.created_at)}
                            </p>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="mt-6 space-y-3 text-sm text-[#6E6E73] dark:text-[#98989F]">
                        <p>
                          GitHub’s public events feed only retains events from the past 90 days. No
                          recent public event entries are returned in this window.
                        </p>
                        <p>
                          Full repository commits and history remain available on{' '}
                          <a
                            href={PERSONAL_INFO.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-[#0071E3] hover:underline dark:text-[#60A5FA]"
                          >
                            github.com/{PERSONAL_INFO.githubUsername}
                          </a>
                          .
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </Reveal>

        {/* Part F: GitHub Achievements */}
        <Reveal delay={0.12}>
          <div className="mt-16 border-t border-black/[0.06] pt-14 dark:border-white/[0.07]">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#0071E3] dark:text-[#60A5FA]">
                GitHub Achievements
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                Recognized workflow milestones.
              </h3>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {GITHUB_ACHIEVEMENTS.map((badge) => (
                <div
                  key={badge.id}
                  className="flex flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-6 transition-colors duration-200 hover:border-black/[0.16] dark:border-white/[0.09] dark:bg-[#121215] dark:hover:border-white/[0.18]"
                >
                  <div className="flex items-center gap-4">
                    <AchievementEmblem id={badge.id} />
                    <div>
                      <h4 className="font-display text-base font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {badge.title}
                      </h4>
                      <p className="text-xs text-[#6E6E73] dark:text-[#98989F]">{badge.subtitle}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#424245] dark:text-[#B4B4BC]">
                    {badge.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
