import { useEffect, useState } from 'react';

const GITHUB_USERNAME = 'ddyuswaa';
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
const REPOS_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`;
const PROFILE_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}`;
const CACHE_KEY = `github_repos_cache_${GITHUB_USERNAME}_v1`;
const CACHE_TTL_MS = 10 * 60 * 1000;

function formatRelativeTime(isoDate) {
  const timestamp = new Date(isoDate).getTime();
  if (Number.isNaN(timestamp)) return 'recently';

  const diffSeconds = Math.round((timestamp - Date.now()) / 1000);
  const absSeconds = Math.abs(diffSeconds);

  const units = [
    { unit: 'year', seconds: 31536000 },
    { unit: 'month', seconds: 2592000 },
    { unit: 'week', seconds: 604800 },
    { unit: 'day', seconds: 86400 },
    { unit: 'hour', seconds: 3600 },
    { unit: 'minute', seconds: 60 },
  ];

  for (const { unit, seconds } of units) {
    if (absSeconds >= seconds) {
      const value = Math.round(diffSeconds / seconds);
      if (typeof Intl !== 'undefined' && typeof Intl.RelativeTimeFormat === 'function') {
        return new Intl.RelativeTimeFormat('en', { numeric: 'auto' }).format(value, unit);
      }
      const absValue = Math.abs(value);
      return `${absValue} ${unit}${absValue === 1 ? '' : 's'} ago`;
    }
  }

  return 'just now';
}

function getSafeGitHubUrl(url) {
  if (typeof url === 'string' && url.startsWith('https://github.com/')) {
    return url;
  }
  return GITHUB_PROFILE_URL;
}

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.timestamp !== 'number' || !Array.isArray(parsed.repos)) {
      return null;
    }
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) {
      sessionStorage.removeItem(CACHE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(payload) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({
      timestamp: Date.now(),
      profile: payload.profile,
      repos: payload.repos,
    }));
  } catch {
    // Ignore sessionStorage quota or privacy mode errors.
  }
}

export default function GitHub() {
  const [state, setState] = useState(() => {
    const cached = readCache();
    if (cached) {
      return {
        status: 'success',
        profile: cached.profile ?? null,
        repos: cached.repos,
        errorMessage: '',
      };
    }
    return {
      status: 'loading',
      profile: null,
      repos: [],
      errorMessage: '',
    };
  });

  useEffect(() => {
    if (state.status === 'success') {
      window.dispatchEvent(new CustomEvent('portfolio:reveal-refresh'));
    }
  }, [state.status]);

  useEffect(() => {
    const cached = readCache();
    if (cached) return undefined;

    const controller = new AbortController();

    async function loadGitHubData() {
      try {
        const [reposResponse, profileResponse] = await Promise.all([
          fetch(REPOS_API_URL, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
          fetch(PROFILE_API_URL, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
        ]);

        if (!reposResponse.ok) {
          const isRateLimit = reposResponse.status === 403 || reposResponse.status === 429;
          throw new Error(
            isRateLimit
              ? 'GitHub API rate limit reached. You can still browse all repositories directly on GitHub.'
              : 'Unable to load GitHub repositories right now. Please try again later or view them directly on GitHub.'
          );
        }

        const reposJson = await reposResponse.json();
        const profileJson = profileResponse.ok ? await profileResponse.json() : null;

        const topRepos = (Array.isArray(reposJson) ? reposJson : [])
          .filter((repo) => repo && !repo.fork)
          .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
          .slice(0, 6)
          .map((repo) => ({
            id: repo.id,
            name: String(repo.name ?? ''),
            html_url: getSafeGitHubUrl(repo.html_url),
            description: repo.description ? String(repo.description) : '',
            language: repo.language ? String(repo.language) : '',
            stargazers_count: Number(repo.stargazers_count ?? 0),
            updated_at: String(repo.updated_at ?? ''),
          }));

        const profile = profileJson
          ? {
            public_repos: Number(profileJson.public_repos ?? 0),
            followers: Number(profileJson.followers ?? 0),
          }
          : null;

        writeCache({ profile, repos: topRepos });
        setState({
          status: 'success',
          profile,
          repos: topRepos,
          errorMessage: '',
        });
      } catch (error) {
        if (controller.signal.aborted) return;
        setState({
          status: 'error',
          profile: null,
          repos: [],
          errorMessage:
            error instanceof Error && error.message
              ? error.message
              : 'Unable to load GitHub repositories right now.',
        });
      }
    }

    loadGitHubData();
    return () => controller.abort();
  }, []);

  return (
    <section className="section-block section-block--panel" id="github" aria-labelledby="github-title">
      <div className="site-container">
        <div className="section-heading section-heading--row">
          <div>
            <p className="section-index">04 / GITHUB</p>
            <h2 id="github-title">Open source <span>activity.</span></h2>
          </div>
          <p className="section-summary">Recent non-fork repositories from @{GITHUB_USERNAME}, cached locally to respect API limits.</p>
        </div>

        {state.status === 'success' && state.profile && (
          <div className="github-summary" aria-label="GitHub profile summary">
            <div className="github-summary__stats">
              <div className="github-summary__item">
                <strong>{state.profile.public_repos}</strong>
                <span>Public repos</span>
              </div>
              <div className="github-summary__item">
                <strong>{state.profile.followers}</strong>
                <span>Followers</span>
              </div>
            </div>
            <a className="text-link" href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer">
              View @{GITHUB_USERNAME} on GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}

        {state.status === 'loading' && (
          <div className="github-grid" aria-busy="true" aria-label="Loading GitHub repositories">
            {Array.from({ length: 6 }).map((_, index) => (
              <div className="github-skeleton" key={index} aria-hidden="true">
                <div className="skeleton-bar skeleton-bar--eyebrow" />
                <div className="skeleton-bar skeleton-bar--title" />
                <div className="skeleton-bar skeleton-bar--line" />
                <div className="skeleton-bar skeleton-bar--short" />
                <div className="skeleton-bar skeleton-bar--meta" />
              </div>
            ))}
          </div>
        )}

        {state.status === 'error' && (
          <div className="github-state" role="status">
            <p className="project-card__number">GITHUB / UNAVAILABLE</p>
            <p>{state.errorMessage}</p>
            <a className="button button--secondary" href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer">
              View on GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}

        {state.status === 'success' && state.repos.length === 0 && (
          <div className="github-state" role="status">
            <p className="project-card__number">GITHUB / EMPTY</p>
            <p>No public non-fork repositories were found for @{GITHUB_USERNAME}.</p>
            <a className="button button--secondary" href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer">
              View on GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}

        {state.status === 'success' && state.repos.length > 0 && (
          <div className="github-grid">
            {state.repos.map((repo, index) => (
              <article className="project-card github-card" key={repo.id}>
                <div className="project-card__body">
                  <p className="project-card__number">0{index + 1} / REPOSITORY</p>
                  <h3>
                    <a
                      className="github-card__title"
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{repo.name}</span>
                      <span className="github-card__arrow" aria-hidden="true">↗</span>
                    </a>
                  </h3>
                  <p className="project-card__description">
                    {repo.description || 'No description provided.'}
                  </p>
                  <div className="github-card__footer">
                    <ul className="project-tech" aria-label="Primary language">
                      <li>{repo.language || 'Other'}</li>
                    </ul>
                    <div className="github-card__meta">
                      <span className="github-card__stats">
                        <span className="github-card__stars" aria-label={`${repo.stargazers_count} stars`}>
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                          <span>{repo.stargazers_count}</span>
                        </span>
                      </span>
                      <span>Updated {formatRelativeTime(repo.updated_at)}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
