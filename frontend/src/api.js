/**
 * api.js
 * Central module for all backend API communication.
 * Abstracts fetch logic so components stay clean.
 */

// In production (after deploying backend), replace with your actual backend URL.
// During development, Vite proxies "/api" to localhost:3001.
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

/**
 * Fetch a GitHub user's full profile and stats from our Express backend.
 * @param {string} username – GitHub username to look up
 * @returns {Promise<{profile, stats, topRepos}>}
 * @throws {Error} with a user-friendly message
 */
export async function fetchGitHubUser(username) {
  const response = await fetch(
    `${BASE_URL}/github/${encodeURIComponent(username.trim())}`,
  );

  const data = await response.json();

  if (!response.ok) {
    // Surface the server's error message (e.g. "user not found")
    throw new Error(data.error || "Something went wrong. Please try again.");
  }

  return data;
}
