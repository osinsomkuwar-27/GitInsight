/**
 * components/Stats.jsx
 * Displays aggregate statistics: total stars, repo count, top languages
 */
import "./Stats.css";

function formatNum(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return String(n);
}

// Map language names to colors (subset of linguist colors)
const LANG_COLORS = {
  JavaScript: "#f7df1e",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Java: "#b07219",
  Go: "#00ADD8",
  Rust: "#dea584",
  "C++": "#f34b7d",
  C: "#555555",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Shell: "#89e051",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Vue: "#41b883",
  "C#": "#178600",
  Dart: "#00B4AB",
  Scala: "#c22d40",
  R: "#198CE7",
};

function getLangColor(lang) {
  return LANG_COLORS[lang] || "#8888aa";
}

export default function Stats({ stats }) {
  const { totalStars, repoCount, languages } = stats;

  // Compute percentages for the language bar
  const totalLangRepos = languages.reduce((s, l) => s + l.count, 0);

  return (
    <div className="stats-container" role="region" aria-label="Repository Statistics">
      <div className="stats-tag">// STATS</div>

      {/* ── Key metrics ──────────────────────────────────────── */}
      <div className="stats-grid">
        <div className="stat-card stat-card--stars">
          <div className="stat-icon">⭐</div>
          <div className="stat-data">
            <span className="stat-value">{formatNum(totalStars)}</span>
            <span className="stat-label">TOTAL STARS</span>
          </div>
        </div>

        <div className="stat-card stat-card--repos">
          <div className="stat-icon">📦</div>
          <div className="stat-data">
            <span className="stat-value">{formatNum(repoCount)}</span>
            <span className="stat-label">REPOSITORIES</span>
          </div>
        </div>
      </div>

      {/* ── Language breakdown ───────────────────────────────── */}
      {languages.length > 0 && (
        <div className="lang-section">
          <div className="lang-header">
            <span className="lang-title">LANGUAGE BREAKDOWN</span>
            <span className="lang-count">{languages.length} langs</span>
          </div>

          {/* Segmented color bar */}
          <div className="lang-bar" role="img" aria-label="Language distribution bar">
            {languages.slice(0, 6).map(({ lang, count }) => (
              <div
                key={lang}
                className="lang-segment"
                style={{
                  width: `${(count / totalLangRepos) * 100}%`,
                  background: getLangColor(lang),
                }}
                title={`${lang}: ${count} repos`}
              />
            ))}
          </div>

          {/* Language legend */}
          <div className="lang-legend">
            {languages.slice(0, 6).map(({ lang, count }) => (
              <div key={lang} className="lang-item">
                <span
                  className="lang-dot"
                  style={{ background: getLangColor(lang) }}
                />
                <span className="lang-name">{lang}</span>
                <span className="lang-pct">
                  {Math.round((count / totalLangRepos) * 100)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}