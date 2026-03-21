export function generateInsights(repos, events) {
  const insights = []
  const langCounts = {}
  for (const r of repos) if (r.language) langCounts[r.language] = (langCounts[r.language] ?? 0) + 1
  const topLangs = Object.entries(langCounts).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0])

  const fe = new Set(['JavaScript','TypeScript','HTML','CSS','Vue','Svelte'])
  const be = new Set(['Python','Go','Rust','Java','C#','Ruby','PHP','C++','C'])
  const ml = new Set(['Jupyter Notebook','R'])
  const hasFe = topLangs.some(l => fe.has(l))
  const hasBe = topLangs.some(l => be.has(l))
  const hasMl = topLangs.some(l => ml.has(l))

  if (topLangs.length > 0) {
    if (hasFe && hasBe) insights.push(`Full-stack profile — strong in ${topLangs.slice(0,2).join(' & ')}`)
    else if (hasMl) insights.push(`Data / ML focus detected (${topLangs.slice(0,2).join(', ')})`)
    else if (hasFe) insights.push(`Strong frontend profile (${topLangs.slice(0,2).join(', ')})`)
    else if (hasBe) insights.push(`Strong backend profile (${topLangs.slice(0,2).join(', ')})`)
    else insights.push(`Primary stack: ${topLangs.join(', ')}`)
  }

  let lastPush = null
  for (const e of events) {
    if (e.type !== 'PushEvent') continue
    const dt = new Date(e.created_at)
    if (!lastPush || dt > lastPush) lastPush = dt
  }
  if (lastPush) {
    const d = Math.floor((Date.now() - lastPush.getTime()) / 86400000)
    if (d <= 7) insights.push('Actively committing — pushed in the last week')
    else if (d <= 30) insights.push(`Recently active — last push ${d} days ago`)
    else if (d <= 180) insights.push(`Moderate activity — last push ${d} days ago`)
    else insights.push(`Low recent activity — last push ${d} days ago`)
  }

  const ownRepos = repos.filter(r => !r.fork)
  const totalForks = ownRepos.reduce((s, r) => s + (r.forks_count ?? 0), 0)
  const forkRatio = ownRepos.length ? totalForks / ownRepos.length : 0
  if (forkRatio >= 2) insights.push('High community engagement — repos are frequently forked')
  else if (forkRatio >= 0.5) insights.push('Moderate open source traction — repos attracting forks')
  else insights.push('Low collaboration signals — few forks or community contributions')

  const totalStars = repos.reduce((s, r) => s + (r.stargazers_count ?? 0), 0)
  if (totalStars >= 500) insights.push(`Strong public reach — ${totalStars} total stars`)
  else if (totalStars >= 50) insights.push(`Growing visibility — ${totalStars} total stars`)
  else if (totalStars > 0) insights.push(`Early traction — ${totalStars} total stars`)
  else insights.push("No stars yet — repos haven't gained public traction")

  const langs = new Set(repos.map(r => r.language).filter(Boolean))
  if (langs.size >= 6) insights.push(`Polyglot developer — ${langs.size} languages in use`)
  else if (langs.size >= 3) insights.push(`Solid tech diversity — ${langs.size} languages`)
  else if (langs.size === 1) insights.push(`Focused stack — primarily a ${[...langs][0]} developer`)

  return insights
}

export function extractLanguages(repos) {
  const counts = {}
  for (const r of repos) if (r.language) counts[r.language] = (counts[r.language] ?? 0) + 1
  return Object.entries(counts).sort((a, b) => b[1] - a[1])
}

export function extractCommitHistory(events) {
  const now = new Date()
  const weekCounts = {}
  for (const e of events) {
    if (e.type !== 'PushEvent') continue
    const dt = new Date(e.created_at)
    if ((now - dt) / 86400000 > 365) continue
    const monday = new Date(dt)
    monday.setDate(dt.getDate() - ((dt.getDay() + 6) % 7))
    const key = monday.toISOString().slice(0, 10)
    weekCounts[key] = (weekCounts[key] ?? 0) + (e.payload?.commits?.length ?? 0)
  }
  const result = []
  for (let i = 51; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7) - 7 * i)
    const key = d.toISOString().slice(0, 10)
    result.push({ week: key, count: weekCounts[key] ?? 0 })
  }
  return result
}

export function getTopRepos(repos, n = 6) {
  return [...repos].sort((a, b) => (b.stargazers_count ?? 0) - (a.stargazers_count ?? 0)).slice(0, n)
}
