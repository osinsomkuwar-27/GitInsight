# GitInsight – GitHub Profile Analyzer

A full-stack web application that analyzes any GitHub profile, displaying user info, statistics, and top repositories in a sleek terminal-inspired UI.

```
Stack:  React 18 + Vite  │  Node.js + Express  │  GitHub REST API
Theme:  Dark / terminal / brutalist-minimal
Fonts:  Syne (display) + Space Mono (mono)
```

---

## 📁 Project Structure

```
gitinsight/
├── frontend/                    # React + Vite app
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── src/
│       ├── main.jsx             # React entry point
│       ├── App.jsx              # Root component + footer
│       ├── api.js               # Backend API communication layer
│       ├── styles/
│       │   ├── global.css       # Design tokens + reset
│       │   └── app.css          # Shell-level styles
│       ├── components/
│       │   ├── SearchBar.jsx    # Username input + search trigger
│       │   ├── ProfileCard.jsx  # Avatar, name, bio, follower stats
│       │   ├── Stats.jsx        # Total stars, repo count, language chart
│       │   └── RepoList.jsx     # Top 5 repos by stars
│       └── pages/
│           └── Home.jsx         # Main page – orchestrates all components
│
└── backend/                     # Node.js + Express API
    ├── server.js                # Express app entry point
    ├── package.json
    ├── .env.example
    └── routes/
    │   └── github.js            # Route definitions
    └── controllers/
        └── githubController.js  # GitHub API logic + data processing
```

---

## 🚀 Running Locally

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9
- (Optional) A [GitHub Personal Access Token](https://github.com/settings/tokens) to raise the API rate limit from 60 → 5,000 req/hr

### 1. Clone / download the project

```bash
git clone <your-repo-url>
cd gitinsight
```

### 2. Set up the Backend

```bash
cd backend
npm install

# Create your env file
cp .env.example .env
# (Optionally) add your GITHUB_TOKEN to .env

# Start the dev server (port 3001)
npm run dev
```

### 3. Set up the Frontend

Open a **second terminal**:

```bash
cd frontend
npm install

# Start the Vite dev server (port 5173)
npm run dev
```

Open **http://localhost:5173** in your browser.

> During development, Vite automatically proxies `/api/*` requests to `localhost:3001`, so no CORS issues.

---

## 🌐 API Reference

### Backend Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/github/:username` | Full profile + stats |

### Example Response: `GET /api/github/torvalds`

```json
{
  "profile": {
    "login": "torvalds",
    "name": "Linus Torvalds",
    "avatar": "https://avatars.githubusercontent.com/u/1024025?v=4",
    "bio": "Nothing to see here, move along...",
    "location": "Portland, OR",
    "blog": "",
    "company": "Linux Foundation",
    "followers": 240000,
    "following": 0,
    "publicRepos": 7,
    "createdAt": "2011-09-03T15:26:22Z",
    "githubUrl": "https://github.com/torvalds"
  },
  "stats": {
    "totalStars": 196000,
    "repoCount": 7,
    "languages": [
      { "lang": "C", "count": 3 },
      { "lang": "Shell", "count": 2 }
    ]
  },
  "topRepos": [
    {
      "id": 2325298,
      "name": "linux",
      "description": "Linux kernel source tree",
      "stars": 186000,
      "forks": 57000,
      "language": "C",
      "url": "https://github.com/torvalds/linux",
      "updatedAt": "2024-01-10T12:00:00Z"
    }
  ]
}
```

### Error Responses

```json
{ "error": "GitHub user \"xyz\" not found." }          // 404
{ "error": "GitHub API rate limit exceeded." }          // 403
{ "error": "Failed to fetch data from GitHub API." }    // 500
```

---

## 🚢 Deployment

### Deploy Backend (Railway / Render / Fly.io)

1. Push the `backend/` folder to its own Git repository (or a monorepo)
2. Connect to [Railway](https://railway.app) or [Render](https://render.com)
3. Set environment variables:
   - `GITHUB_TOKEN` – your PAT
   - `FRONTEND_URL` – your Vercel frontend URL (for CORS)
   - `PORT` – leave unset; platform sets it automatically
4. Deploy with `npm start`
5. Note your backend URL (e.g. `https://gitinsight-api.railway.app`)

### Deploy Frontend (Vercel)

1. Push the `frontend/` folder to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → import your repo
3. Set **Framework Preset** to `Vite`
4. Add environment variable:
   - `VITE_API_BASE_URL` = your backend URL (e.g. `https://gitinsight-api.railway.app/api`)
5. Click **Deploy** ✅

> **Important:** After deploying both services, update the backend's `FRONTEND_URL` env var to your Vercel URL so the CORS policy allows your frontend.

---

## ⚙️ Environment Variables

### Backend `.env`

| Variable | Required | Description |
|----------|----------|-------------|
| `GITHUB_TOKEN` | No | GitHub PAT – raises rate limit to 5,000 req/hr |
| `PORT` | No | Server port (default: 3001) |
| `FRONTEND_URL` | No | Vercel URL for CORS (default: `*`) |

### Frontend `.env`

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_BASE_URL` | Prod only | Backend base URL (e.g. `https://api.example.com/api`) |

---

## 🔧 Available Scripts

### Backend

| Script | Command | Description |
|--------|---------|-------------|
| dev | `npm run dev` | Start with nodemon (auto-restart) |
| start | `npm start` | Start for production |

### Frontend

| Script | Command | Description |
|--------|---------|-------------|
| dev | `npm run dev` | Vite dev server |
| build | `npm run build` | Production build → `dist/` |
| preview | `npm run preview` | Preview production build locally |

---

## 🛠️ Architecture Notes

- **Proxy pattern**: The frontend never calls GitHub directly — all requests go through the Express backend. This keeps tokens server-side and allows caching/rate-limit management.
- **Parallel fetching**: `Promise.all` is used to fetch user profile and repositories simultaneously, halving response time.
- **Data processing on the server**: Star aggregation, repo sorting, and language analysis happen in the controller, keeping the frontend lean.
- **Design tokens**: All colors, fonts, and spacing are CSS custom properties in `global.css`, making theming simple.