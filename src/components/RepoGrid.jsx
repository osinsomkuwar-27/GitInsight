import { motion } from 'framer-motion'
import { Star, GitFork, ExternalLink } from 'lucide-react'

export default function RepoGrid({ repos }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#888888', marginBottom: 16 }}>
        Top Repositories
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
        {repos.map((repo, i) => (
          <motion.a
            key={repo.name}
            href={`https://github.com/${repo.full_name}`}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i + 0.3 }}
            style={{
              display: 'flex', flexDirection: 'column', gap: 10,
              background: '#FDFAF6', border: '1px solid #D6CEC3', borderRadius: 14,
              padding: 20, textDecoration: 'none',
              boxShadow: '0 1px 4px rgba(26,26,26,0.05)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = '#E24A3B'
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(226,74,59,0.1)'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = '#D6CEC3'
              e.currentTarget.style.boxShadow = '0 1px 4px rgba(26,26,26,0.05)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
              <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 13, fontWeight: 500, color: '#E24A3B', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {repo.name}
              </span>
              <ExternalLink size={12} style={{ color: '#D6CEC3', flexShrink: 0, marginTop: 2 }} />
            </div>

            {/* Description */}
            {repo.description && (
              <p style={{ fontSize: 12, color: '#555555', lineHeight: 1.55, margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontFamily: 'Inter, sans-serif' }}>
                {repo.description}
              </p>
            )}

            {/* Footer */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginTop: 'auto' }}>
              {repo.language && (
                <span style={{ fontSize: 11, fontFamily: 'Inter, sans-serif', color: '#555555', background: '#F4EFE8', border: '1px solid #D6CEC3', borderRadius: 4, padding: '2px 8px' }}>
                  {repo.language}
                </span>
              )}
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, fontFamily: '"DM Mono", monospace', color: '#888888' }}>
                <Star size={10} style={{ color: '#D97706' }} />{repo.stargazers_count}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, fontFamily: '"DM Mono", monospace', color: '#888888' }}>
                <GitFork size={10} />{repo.forks_count}
              </span>
              {repo.topics?.slice(0, 1).map(t => (
                <span key={t} style={{ fontSize: 10, fontFamily: 'Inter, sans-serif', color: '#E24A3B', background: '#FDECEA', border: '1px solid #F5C4BE', borderRadius: 4, padding: '2px 7px' }}>
                  {t}
                </span>
              ))}
            </div>
          </motion.a>
        ))}
      </div>
    </motion.div>
  )
}
