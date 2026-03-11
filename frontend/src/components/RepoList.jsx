/**
 * components/RepoList.jsx
 * Renders the top 5 repositories sorted by star count
 */
import "./RepoList.css";

// Language dot colors (shared subset)
const LANG_COLORS = {
  JavaScript: "#f7df1e", TypeScript: "#3178c6", Python: "#3572A5",
  Java: "#b07219", Go: "#00ADD8", Rust: "#dea584", "C++": "#f34b7d",
  C: "#555555", Ruby: "#701516", PHP: "#4F5D95", Swift: "#F05138",
  Kotlin: "#A97BFF", Shell: "#89e051", HTML: "#e34c26", CSS: "#563d7c",
  Vue: "#41b883", "C#": "#178600", Dart: "#00B4AB",
};
const getLangColor = (lang) => LANG_COLORS[lang] || "#8888aa";

// Relative time helper
function timeAgo(isoDate) {
  const diff = Date.now() - new Date(isoDate).getTime();
  const days = Math.floor(diff / 86_400_000);
  if (days === 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

function RepoCard({ repo, rank }) {
  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      className="repo-card"
      aria-label={`${repo.name} – ${repo.stars} stars`}
    >
      {/* Rank badge */}
      <div className="repo-rank">#{rank}</div>

      <div className="repo-body">
        {/* Header */}
        <div className="repo-header">
          <span className="repo-name">{repo.name}</span>
          <span className="repo-arrow">↗</span>
        </div>

        {/* Description */}
        {repo.description && (
          <p className="repo-desc">{repo.description}</p>
        )}

        {/* Footer */}
        <div className="repo-footer">
          <div className="repo-meta-left">
            {repo.language && (
              <span className="repo-lang">
                <span
                  className="lang-dot"
                  style={{ background: getLangColor(repo.language) }}
                />
                {repo.language}
              </span>
            )}
            <span className="repo-stars">
              <span className="star-icon">⭐</span>
              {repo.stars.toLocaleString()}
            </span>
            <span className="repo-forks">
              <span>⑂</span>
              {repo.forks.toLocaleString()}
            </span>
          </div>
          <span className="repo-updated">
            Updated {timeAgo(repo.updatedAt)}
          </span>
        </div>
      </div>
    </a>
  );
}

export default function RepoList({ repos }) {
  if (!repos || repos.length === 0) {
    return (
      <div className="repolist-empty">
        <p>No public repositories found.</p>
      </div>
    );
  }

  return (
    <div className="repolist-container" role="region" aria-label="Top Repositories">
      <div className="repolist-header">
        <span className="repolist-tag">// TOP_REPOS</span>
        <span className="repolist-sub">sorted by ⭐ stars</span>
      </div>

      <div className="repolist-grid">
        {repos.map((repo, i) => (
          <RepoCard key={repo.id} repo={repo} rank={i + 1} />
        ))}
      </div>
    </div>
  );
}