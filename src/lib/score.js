const clamp = (v, max) => Math.min(v, max)
const log1p = (x) => Math.log(1 + x)

function scoreActivity(events) {
  const cutoff = Date.now() - 90 * 86400 * 1000
  let commits = 0
  for (const e of events) {
    if (e.type !== 'PushEvent') continue
    if (new Date(e.created_at).getTime() < cutoff) continue
    commits += e.payload?.commits?.length ?? 0
  }
  return clamp(30 * log1p(commits) / log1p(50), 30)
}

function scoreStars(repos) {
  const total = repos.reduce((s, r) => s + (r.stargazers_count ?? 0), 0)
  return clamp(20 * log1p(total) / log1p(100), 20)
}

function scoreRepoQuality(repos) {
  if (!repos.length) return 0
  const avg = repos.reduce((s, r) => {
    let q = 0
    if (r.description) q += 0.35
    if (r.topics?.length) q += 0.25
    if (r.license) q += 0.20
    if (!r.fork) q += 0.20
    return s + q
  }, 0) / repos.length
  return avg * 20
}

function scoreConsistency(events) {
  const cutoff = Date.now() - 365 * 86400 * 1000
  const weeks = new Set()
  for (const e of events) {
    if (e.type !== 'PushEvent') continue
    const dt = new Date(e.created_at)
    if (dt.getTime() < cutoff) continue
    const monday = new Date(dt)
    monday.setDate(dt.getDate() - ((dt.getDay() + 6) % 7))
    weeks.add(monday.toISOString().slice(0, 10))
  }
  return clamp(15 * weeks.size / 52, 15)
}

function scoreTechDiversity(repos) {
  const langs = new Set(repos.map(r => r.language).filter(Boolean))
  return clamp(15 * log1p(langs.size) / log1p(5), 15)
}

export function computeScore(repos, events) {
  const activity = scoreActivity(events)
  const stars = scoreStars(repos)
  const repoQuality = scoreRepoQuality(repos)
  const consistency = scoreConsistency(events)
  const techDiversity = scoreTechDiversity(repos)
  const total = activity + stars + repoQuality + consistency + techDiversity
  return {
    activity: +activity.toFixed(1),
    stars: +stars.toFixed(1),
    repoQuality: +repoQuality.toFixed(1),
    consistency: +consistency.toFixed(1),
    techDiversity: +techDiversity.toFixed(1),
    total: +total.toFixed(1),
  }
}
