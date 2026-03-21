import { useState, useCallback } from 'react'
import { fetchAll } from '@/lib/github'
import { computeScore } from '@/lib/score'
import { generateInsights, extractLanguages, extractCommitHistory, getTopRepos } from '@/lib/insights'

export function useGitInsight() {
  const [state, setState] = useState({ status: 'idle', data: null, error: null })

  const analyze = useCallback(async (username) => {
    setState({ status: 'loading', data: null, error: null })
    try {
      const { user, repos, events } = await fetchAll(username.trim())
      setState({
        status: 'success',
        error: null,
        data: {
          user,
          topRepos: getTopRepos(repos),
          languages: extractLanguages(repos),
          commitHistory: extractCommitHistory(events),
          score: computeScore(repos, events),
          insights: generateInsights(repos, events),
          totalStars: repos.reduce((s, r) => s + (r.stargazers_count ?? 0), 0),
        },
      })
    } catch (err) {
      setState({
        status: 'error',
        data: null,
        error:
          err.message === 'USER_NOT_FOUND' ? 'GitHub user not found.' :
          err.message === 'RATE_LIMITED' ? 'GitHub rate limit hit. Add VITE_GITHUB_TOKEN to your .env' :
          'Something went wrong. Check your connection.',
      })
    }
  }, [])

  return { ...state, analyze }
}
