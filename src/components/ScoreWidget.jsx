import { motion } from 'framer-motion'

const BARS = [
  { key: 'activity',      label: 'Activity',       max: 30, color: '#E24A3B' },
  { key: 'stars',         label: 'Stars',          max: 20, color: '#C73E30' },
  { key: 'repoQuality',   label: 'Repo quality',   max: 20, color: '#2E2E2E' },
  { key: 'consistency',   label: 'Consistency',    max: 15, color: '#555555' },
  { key: 'techDiversity', label: 'Tech diversity', max: 15, color: '#888888' },
]

function getLabel(total) {
  if (total >= 80) return { text: 'Elite',    color: '#16A34A' }
  if (total >= 65) return { text: 'Strong',   color: '#E24A3B' }
  if (total >= 45) return { text: 'Growing',  color: '#D97706' }
  if (total >= 25) return { text: 'Emerging', color: '#888888' }
  return               { text: 'Beginner',    color: '#AAAAAA' }
}

export default function ScoreWidget({ score }) {
  const { total } = score
  const { text, color } = getLabel(total)
  const R = 52, C = 2 * Math.PI * R
  const dash = (total / 100) * C

  return (
    <div style={{
      background: '#FDFAF6', border: '1px solid #D6CEC3',
      borderRadius: 20, padding: 28,
      boxShadow: '0 1px 4px rgba(26,26,26,0.06)',
    }}>
      <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#888888', marginBottom: 24 }}>
        Developer Score
      </div>

      {/* Horizontal layout — ring left, bars right — now has full width to breathe */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>

        {/* Ring */}
        <div style={{ flexShrink: 0 }}>
          <svg width={128} height={128} viewBox="0 0 128 128">
            <circle cx={64} cy={64} r={R} fill="none" stroke="#E8E1D8" strokeWidth={10} />
            <motion.circle
              cx={64} cy={64} r={R} fill="none"
              stroke={color} strokeWidth={10} strokeLinecap="round"
              strokeDasharray={`${dash} ${C}`} strokeDashoffset={C * 0.25}
              initial={{ strokeDasharray: `0 ${C}` }}
              animate={{ strokeDasharray: `${dash} ${C}` }}
              transition={{ duration: 1.1, ease: 'easeOut', delay: 0.2 }}
            />
            <text x={64} y={56} textAnchor="middle" fill={color}
              fontSize={28} fontWeight={800} fontFamily='"Playfair Display",serif'>
              {Math.round(total)}
            </text>
            <text x={64} y={76} textAnchor="middle" fill="#888888"
              fontSize={11} fontFamily="Inter,sans-serif" fontWeight={500}>
              {text}
            </text>
          </svg>
        </div>

        {/* Score label beside ring */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flexShrink: 0 }}>
          <div style={{ fontFamily: '"Playfair Display", serif', fontWeight: 900, fontSize: 48, color: color, lineHeight: 1, letterSpacing: '-0.04em' }}>
            {Math.round(total)}
            <span style={{ fontSize: 16, color: '#AAAAAA', fontFamily: 'Inter, sans-serif', fontWeight: 400, marginLeft: 6 }}>/100</span>
          </div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#555555' }}>{text} developer</div>
        </div>

        {/* Divider */}
        <div style={{ width: 1, height: 80, background: '#E8E1D8', flexShrink: 0 }} />

        {/* Bars — now wide */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {BARS.map((b, i) => (
            <div key={b.key} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 12, color: '#555555', width: 100, flexShrink: 0, fontFamily: 'Inter, sans-serif' }}>{b.label}</span>
              <div style={{ flex: 1, height: 4, background: '#E8E1D8', borderRadius: 2, overflow: 'hidden' }}>
                <motion.div
                  style={{ height: '100%', background: b.color, borderRadius: 2 }}
                  initial={{ width: 0 }}
                  animate={{ width: `${(score[b.key] / b.max) * 100}%` }}
                  transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 * i }}
                />
              </div>
              <span style={{ fontSize: 12, fontFamily: '"DM Mono", monospace', color: '#888888', width: 32, textAlign: 'right', flexShrink: 0 }}>
                {score[b.key]}
              </span>
              <span style={{ fontSize: 11, fontFamily: '"DM Mono", monospace', color: '#CCCCCC', width: 28, textAlign: 'right', flexShrink: 0 }}>
                /{b.max}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
