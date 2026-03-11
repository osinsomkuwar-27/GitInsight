/**
 * components/ProfileCard.jsx
 * Displays GitHub user avatar, name, bio, and key social stats
 */
import "./ProfileCard.css";

// Format large numbers with K/M abbreviations
function formatNum(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return String(n);
}

// Format ISO date string to a readable year
function joinedYear(isoDate) {
  return new Date(isoDate).getFullYear();
}

export default function ProfileCard({ profile }) {
  const {
    login, name, avatar, bio,
    location, blog, company,
    followers, following, publicRepos,
    createdAt, githubUrl,
  } = profile;

  return (
    <div className="profile-card" role="region" aria-label="User Profile">
      {/* ── Avatar ─────────────────────────────────────────── */}
      <div className="profile-avatar-wrap">
        <img
          src={avatar}
          alt={`${login}'s avatar`}
          className="profile-avatar"
          loading="lazy"
        />
        <div className="avatar-glow" />
      </div>

      {/* ── Identity ───────────────────────────────────────── */}
      <div className="profile-identity">
        <div className="profile-tag">// USER_PROFILE</div>
        {name && <h2 className="profile-name">{name}</h2>}
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="profile-login"
        >
          @{login}
        </a>
        {bio && <p className="profile-bio">{bio}</p>}
      </div>

      {/* ── Meta info ──────────────────────────────────────── */}
      <div className="profile-meta">
        {location && (
          <span className="meta-item">
            <span className="meta-icon">📍</span> {location}
          </span>
        )}
        {company && (
          <span className="meta-item">
            <span className="meta-icon">🏢</span> {company}
          </span>
        )}
        {blog && (
          <a
            href={blog.startsWith("http") ? blog : `https://${blog}`}
            target="_blank"
            rel="noopener noreferrer"
            className="meta-item meta-link"
          >
            <span className="meta-icon">🔗</span> {blog}
          </a>
        )}
        {createdAt && (
          <span className="meta-item">
            <span className="meta-icon">📅</span> Joined {joinedYear(createdAt)}
          </span>
        )}
      </div>

      {/* ── Social stats ───────────────────────────────────── */}
      <div className="profile-stats">
        <div className="pstat">
          <span className="pstat-value">{formatNum(followers)}</span>
          <span className="pstat-label">FOLLOWERS</span>
        </div>
        <div className="pstat-divider" />
        <div className="pstat">
          <span className="pstat-value">{formatNum(following)}</span>
          <span className="pstat-label">FOLLOWING</span>
        </div>
        <div className="pstat-divider" />
        <div className="pstat">
          <span className="pstat-value">{formatNum(publicRepos)}</span>
          <span className="pstat-label">REPOS</span>
        </div>
      </div>

      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="profile-gh-link"
      >
        View on GitHub ↗
      </a>
    </div>
  );
}