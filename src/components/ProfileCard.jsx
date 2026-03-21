import { motion } from 'framer-motion'
import { MapPin, Building2, Calendar, ExternalLink } from 'lucide-react'

export default function ProfileCard({ user, totalStars }) {
  const joined = new Date(user.created_at).getFullYear()
  const stats = [
    { label: 'Repos',     value: user.public_repos },
    { label: 'Followers', value: user.followers },
    { label: 'Stars',     value: totalStars },
    { label: 'Following', value: user.following },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        background: '#FDFAF6', border: '1px solid #D6CEC3', borderRadius: 20,
        padding: 28, display: 'flex', gap: 24, alignItems: 'flex-start',
        boxShadow: '0 1px 4px rgba(26,26,26,0.06)',
      }}
    >
      {/* Avatar */}
      <div style={{ position: 'relative', flexShrink: 0 }}>
        <img src={user.avatar_url} alt={user.login}
          style={{ width: 80, height: 80, borderRadius: 14, border: '2px solid #D6CEC3', display: 'block' }} />
        <div style={{ position: 'absolute', bottom: -3, right: -3, width: 14, height: 14, background: '#22C55E', borderRadius: '50%', border: '2.5px solid #FDFAF6' }} />
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap', marginBottom: 4 }}>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontWeight: 800, fontSize: 22, color: '#1A1A1A', margin: 0, letterSpacing: '-0.02em' }}>
            {user.name || user.login}
          </h2>
          <a href={`https://github.com/${user.login}`} target="_blank" rel="noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: '"DM Mono", monospace', fontSize: 12, color: '#E24A3B', transition: 'opacity 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
            @{user.login}<ExternalLink size={10} />
          </a>
        </div>

        {user.bio && <p style={{ fontSize: 14, color: '#555555', lineHeight: 1.55, maxWidth: 480, margin: '0 0 12px', fontFamily: 'Inter, sans-serif' }}>{user.bio}</p>}

        {/* Chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
          {user.location && <Chip icon={<MapPin size={10} />}>{user.location}</Chip>}
          {user.company  && <Chip icon={<Building2 size={10} />}>{user.company}</Chip>}
          <Chip icon={<Calendar size={10} />}>Joined {joined}</Chip>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
          {stats.map(s => (
            <div key={s.label}>
              <div style={{ fontFamily: '"Playfair Display", serif', fontWeight: 800, fontSize: 22, color: '#1A1A1A', lineHeight: 1 }}>
                {s.value.toLocaleString()}
              </div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 3 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function Chip({ icon, children }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      background: '#F4EFE8', border: '1px solid #D6CEC3', borderRadius: 6,
      padding: '4px 10px', fontSize: 12, color: '#555555', fontFamily: 'Inter, sans-serif',
    }}>
      <span style={{ color: '#888888' }}>{icon}</span>
      {children}
    </span>
  )
}
