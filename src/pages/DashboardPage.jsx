import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useGitInsight } from '@/hooks/useGitInsight'
import PageWrapper from '@/components/PageWrapper'
import Navbar from '@/components/landing/Navbar'
import SearchBar from '@/components/SearchBar'
import ProfileCard from '@/components/ProfileCard'
import ScoreWidget from '@/components/ScoreWidget'
import InsightsPanel from '@/components/InsightsPanel'
import RepoGrid from '@/components/RepoGrid'
import { SkeletonProfile, SkeletonCard } from '@/components/Skeleton'

export default function DashboardPage() {
  const { status, data, error, analyze } = useGitInsight()
  const [searchParams] = useSearchParams()

  useEffect(() => {
    const user = searchParams.get('user')
    if (user) analyze(user)
  }, [])

  return (
    <PageWrapper>
      <div style={{ background: '#F4EFE8', minHeight: '100vh', position: 'relative' }}>

        <div className="dot-grid" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', opacity: 0.55, zIndex: 0 }} />
        <div style={{ position: 'fixed', top: 80,  right: 60,  width: 200, height: 200, borderRadius: '50%', border: '2px solid rgba(226,74,59,0.12)', pointerEvents: 'none', zIndex: 0 }} />
        <div style={{ position: 'fixed', top: 130, right: 110, width: 90,  height: 90,  borderRadius: '50%', background: 'rgba(226,74,59,0.07)', pointerEvents: 'none', zIndex: 0 }} />
        <div style={{ position: 'fixed', bottom: 160, left: 40, width: 120, height: 120, borderRadius: '50%', border: '1.5px solid rgba(26,26,26,0.07)', pointerEvents: 'none', zIndex: 0 }} />

        <Navbar />

        <div style={{ maxWidth: 960, margin: '0 auto', padding: '100px 32px 80px', position: 'relative', zIndex: 1 }}>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: 48 }}
          >
            <span style={{ display: 'inline-block', marginBottom: 16, fontFamily: '"DM Mono", monospace', fontSize: 11, fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#888888' }}>
              Developer Intelligence
            </span>
            <h1 style={{ fontFamily: '"Playfair Display", serif', fontWeight: 900, fontSize: 'clamp(40px, 6vw, 68px)', letterSpacing: '-0.04em', lineHeight: 0.95, color: '#1A1A1A', margin: '0 0 20px' }}>
              Analyze any<br />
              GitHub <span style={{ color: '#E24A3B', fontStyle: 'italic' }}>profile.</span>
            </h1>
            <p style={{ fontSize: 16, color: '#555555', fontFamily: 'Inter, sans-serif', fontWeight: 400, maxWidth: 440, lineHeight: 1.6, margin: '0 0 32px' }}>
              Enter a GitHub username to instantly get a developer score, smart insights, and language breakdown.
            </p>
            <SearchBar onSearch={analyze} loading={status === 'loading'} />
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  style={{ marginTop: 14, display: 'inline-flex', alignItems: 'center', gap: 8, background: '#FDECEA', border: '1px solid #F5C4BE', borderRadius: 8, padding: '9px 14px', fontSize: 13, color: '#C73E30', fontFamily: '"DM Mono", monospace' }}
                >
                  ✕ {error}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {(status === 'loading' || status === 'success') && (
            <div style={{ height: 1, background: '#D6CEC3', marginBottom: 32 }} />
          )}

          {/* Loading */}
          {status === 'loading' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <SkeletonProfile />
              <SkeletonCard />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <SkeletonCard /><SkeletonCard />
              </div>
            </motion.div>
          )}

          {/* Idle */}
          {status === 'idle' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} style={{ paddingTop: 40 }}>
              <p style={{ fontSize: 11, color: '#AAAAAA', fontFamily: '"DM Mono", monospace', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
                Try an example
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {['torvalds', 'gaearon', 'sindresorhus', 'yyx990803'].map(name => (
                  <button key={name} onClick={() => analyze(name)}
                    style={{ background: '#FDFAF6', border: '1px solid #D6CEC3', borderRadius: 10, padding: '10px 18px', fontFamily: '"DM Mono", monospace', fontSize: 13, color: '#555555', cursor: 'pointer', transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', gap: 6 }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#E24A3B'; e.currentTarget.style.color = '#E24A3B'; e.currentTarget.style.background = '#FDECEA' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#D6CEC3'; e.currentTarget.style.color = '#555555'; e.currentTarget.style.background = '#FDFAF6' }}
                  >
                    <span style={{ color: '#E24A3B', fontWeight: 700 }}>@</span>{name}
                  </button>
                ))}
              </div>
              <div style={{ marginTop: 80, textAlign: 'center', fontFamily: '"Playfair Display", serif', fontSize: 'clamp(60px, 12vw, 140px)', fontWeight: 900, letterSpacing: '-0.05em', color: 'rgba(26,26,26,0.04)', lineHeight: 1, userSelect: 'none', pointerEvents: 'none' }}>
                GitInsight
              </div>
            </motion.div>
          )}

          {/* Results */}
          <AnimatePresence>
            {status === 'success' && data && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <ProfileCard user={data.user} totalStars={data.totalStars} />
                <ScoreWidget score={data.score} />
                <InsightsPanel insights={data.insights} languages={data.languages} />
                <RepoGrid repos={data.topRepos} />
                <div style={{ textAlign: 'center', paddingTop: 24 }}>
                  <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 11, color: '#CCCCCC', letterSpacing: '0.08em' }}>
                    DATA FROM GITHUB REST API · CACHED FOR 5 MIN
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </PageWrapper>
  )
}