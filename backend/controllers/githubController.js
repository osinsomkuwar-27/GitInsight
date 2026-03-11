/**
 * controllers/githubController.js
 * Handles all GitHub API data fetching and processing logic
 */

const axios = require("axios");

// Base URL for the GitHub REST API
const GITHUB_BASE_URL = "https://api.github.com";

/**
 * Build authenticated headers.
 * A personal access token is optional but strongly recommended to avoid
 * GitHub's 60 req/hr unauthenticated rate limit.
 */
const getHeaders = () => {
  const headers = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) {
    headers["Authorization"] = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
};

/**
 * GET /api/github/:username
 * Returns a combined payload: user profile + processed repo statistics
 */
const getUserProfile = async (req, res) => {
  const { username } = req.params;

  if (!username || username.trim() === "") {
    return res.status(400).json({ error: "Username is required" });
  }

  try {
    const headers = getHeaders();

    // Fetch profile and repos in parallel for speed
    const [profileRes, reposRes] = await Promise.all([
      axios.get(`${GITHUB_BASE_URL}/users/${username}`, { headers }),
      axios.get(`${GITHUB_BASE_URL}/users/${username}/repos`, {
        headers,
        params: {
          per_page: 100, // fetch up to 100 repos so star count is accurate
          sort: "updated",
        },
      }),
    ]);

    const profile = profileRes.data;
    const repos = reposRes.data;

    // ── Process repository data ────────────────────────────────────────────

    // Calculate the total star count across all repos
    const totalStars = repos.reduce(
      (sum, repo) => sum + repo.stargazers_count,
      0,
    );

    // Sort repos by stars descending and take the top 5
    const topRepos = repos
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 5)
      .map((repo) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        language: repo.language,
        url: repo.html_url,
        updatedAt: repo.updated_at,
      }));

    // Collect unique languages used across all repos
    const languageMap = {};
    repos.forEach((repo) => {
      if (repo.language) {
        languageMap[repo.language] = (languageMap[repo.language] || 0) + 1;
      }
    });
    const languages = Object.entries(languageMap)
      .sort((a, b) => b[1] - a[1])
      .map(([lang, count]) => ({ lang, count }));

    // ── Structured response payload ────────────────────────────────────────
    res.json({
      profile: {
        login: profile.login,
        name: profile.name,
        avatar: profile.avatar_url,
        bio: profile.bio,
        location: profile.location,
        blog: profile.blog,
        company: profile.company,
        followers: profile.followers,
        following: profile.following,
        publicRepos: profile.public_repos,
        createdAt: profile.created_at,
        githubUrl: profile.html_url,
      },
      stats: {
        totalStars,
        repoCount: repos.length,
        languages,
      },
      topRepos,
    });
  } catch (err) {
    // Differentiate GitHub 404 (user not found) from other errors
    if (err.response?.status === 404) {
      return res
        .status(404)
        .json({ error: `GitHub user "${username}" not found.` });
    }
    if (err.response?.status === 403) {
      return res
        .status(403)
        .json({ error: "GitHub API rate limit exceeded. Try again later." });
    }
    console.error("GitHub API error:", err.message);
    res.status(500).json({ error: "Failed to fetch data from GitHub API." });
  }
};

module.exports = { getUserProfile };
