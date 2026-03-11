/**
 * GitInsight Backend – server.js
 * Express server that proxies GitHub API requests and returns processed data
 */

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const githubRoutes = require("./routes/github");

const app = express();
const PORT = process.env.PORT || 3001;

// ── Middleware ───────────────────────────────────────────────────────────────
app.use(
  cors({
    // In production, replace "*" with your actual Vercel frontend URL
    origin: process.env.FRONTEND_URL || "*",
    methods: ["GET"],
  }),
);
app.use(express.json());

// ── Routes ───────────────────────────────────────────────────────────────────
app.use("/api/github", githubRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`🚀 GitInsight API running on http://localhost:${PORT}`);
});
