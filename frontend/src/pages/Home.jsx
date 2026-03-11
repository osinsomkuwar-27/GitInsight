/**
 * pages/Home.jsx
 * Main page – orchestrates data fetching and assembles all components
 */
import { useState } from "react";
import SearchBar from "../components/SearchBar";
import ProfileCard from "../components/ProfileCard";
import Stats from "../components/Stats";
import RepoList from "../components/RepoList";
import { fetchGitHubUser } from "../api";
import "./Home.css";

// Loading skeleton placeholder
function Skeleton() {
  return (
    <div className="skeleton-layout">
      {[1, 2, 3].map((n) => (
        <div key={n} className="skeleton-block" style={{ animationDelay: `${n * 0.1}s` }} />
      ))}
    </div>
  );
}

// Error state
function ErrorState({ message, onRetry }) {
  return (
    <div className="error-state" role="alert">
      <div className="error-icon">⚠</div>
      <p className="error-msg">{message}</p>
      <button className="error-retry" onClick={onRetry}>
        ↩ Try again
      </button>
    </div>
  );
}

export default function Home() {
  const [data, setData] = useState(null);       // { profile, stats, topRepos }
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (username) => {
    setLoading(true);
    setError(null);
    setData(null);
    setSearched(true);

    try {
      const result = await fetchGitHubUser(username);
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    setError(null);
    setSearched(false);
  };

  return (
    <div className="home-page">
      {/* ── Header ────────────────────────────────────────── */}
      <header className="home-header">
        <div className="header-badge">v1.0</div>
        <h1 className="home-title">
          <span className="title-git">Git</span>
          <span className="title-insight">Insight</span>
        </h1>
        <p className="home-subtitle">
          Analyze any GitHub profile — stars, repos, languages & more.
        </p>
      </header>

      {/* ── Search ────────────────────────────────────────── */}
      <section className="search-section">
        <SearchBar onSearch={handleSearch} loading={loading} />
      </section>

      {/* ── Results area ─────────────────────────────────── */}
      <main className="results-area">
        {/* Loading */}
        {loading && <Skeleton />}

        {/* Error */}
        {!loading && error && (
          <ErrorState message={error} onRetry={handleRetry} />
        )}

        {/* Results */}
        {!loading && !error && data && (
          <div className="results-grid">
            {/* Left column: profile + stats */}
            <aside className="results-sidebar">
              <ProfileCard profile={data.profile} />
              <Stats stats={data.stats} />
            </aside>

            {/* Right column: repo list */}
            <section className="results-main">
              <RepoList repos={data.topRepos} />
            </section>
          </div>
        )}

        {/* Empty / initial state */}
        {!loading && !error && !searched && (
          <div className="empty-state">
            <div className="empty-grid">
              {["torvalds", "gaearon", "sindresorhus", "tj"].map((u) => (
                <button
                  key={u}
                  className="suggestion-btn"
                  onClick={() => handleSearch(u)}
                >
                  @{u}
                </button>
              ))}
            </div>
            <p className="empty-label">— or try one of these —</p>
          </div>
        )}
      </main>
    </div>
  );
}