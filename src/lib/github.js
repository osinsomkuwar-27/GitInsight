const TOKEN = import.meta.env.VITE_GITHUB_TOKEN
const BASE = 'https://api.github.com'

const headers = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
}

async function get(path, params = {}) {
  const url = new URL(BASE + path)
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v))
  const res = await fetch(url, { headers })
  if (!res.ok) {
    if (res.status === 404) throw new Error('USER_NOT_FOUND')
    if (res.status === 403) throw new Error('RATE_LIMITED')
    throw new Error('GITHUB_ERROR')
  }
  return res.json()
}

export async function fetchAll(username) {
  const [user, repos, events] = await Promise.all([
    get(`/users/${username}`),
    get(`/users/${username}/repos`, { per_page: 100, sort: 'pushed' }),
    get(`/users/${username}/events/public`, { per_page: 100 }),
  ])
  return { user, repos, events }
}
