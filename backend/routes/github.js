/**
 * routes/github.js
 * Defines all GitHub-related API routes
 */

const express = require("express");
const router = express.Router();
const { getUserProfile } = require("../controllers/githubController");

// GET /api/github/:username
// Fetches a GitHub user's profile + repo stats
router.get("/:username", getUserProfile);

module.exports = router;
