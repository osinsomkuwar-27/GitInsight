import { motion } from 'framer-motion'
import { Sparkles, Code2 } from 'lucide-react'

const LANG_COLORS = ['#E24A3B', '#C73E30', '#2E2E2E', '#555555', '#888888', '#AAAAAA', '#D6CEC3', '#E8E1D8']

export default function InsightsPanel({ insights, languages }) {
  const total = languages.reduce((s, [, c]) => s + c, 0)

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>

      {/* Smart Insights — dark card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        style={{ background: '#2E2E2E', borderRadius: 20, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
          <Sparkles size={13} style={{ color: '#E24A3B' }} />
          <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(244,239,232,0.4)' }}>
            Smart Insights
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {insights.map((ins, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * i + 0.3 }}
              style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}
            >
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#E24A3B', flexShrink: 0, marginTop: 6 }} />
              <span style={{ fontSize: 13, color: 'rgba(244,239,232,0.65)', lineHeight: 1.55, fontFamily: 'Inter, sans-serif' }}>{ins}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Languages — light card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.25 }}
        style={{ background: '#FDFAF6', border: '1px solid #D6CEC3', borderRadius: 20, padding: 24, boxShadow: '0 1px 4px rgba(26,26,26,0.06)' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
          <Code2 size={13} style={{ color: '#E24A3B' }} />
          <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#888888' }}>
            Languages
          </span>
        </div>

        {/* Stacked bar */}
        <div style={{ display: 'flex', height: 6, borderRadius: 4, overflow: 'hidden', marginBottom: 20, gap: 2 }}>
          {languages.slice(0, 6).map(([lang, count], i) => (
            <motion.div key={lang}
              initial={{ flex: 0 }}
              animate={{ flex: count / total }}
              transition={{ duration: 0.6, delay: 0.05 * i + 0.3 }}
              style={{ background: LANG_COLORS[i % LANG_COLORS.length], borderRadius: 2 }}
            />
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {languages.slice(0, 7).map(([lang, count], i) => {
            const pct = Math.round((count / total) * 100)
            return (
              <div key={lang} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: LANG_COLORS[i % LANG_COLORS.length], flexShrink: 0 }} />
                <span style={{ fontSize: 12, color: '#555555', width: 100, flexShrink: 0, fontFamily: 'Inter, sans-serif' }}>{lang}</span>
                <div style={{ flex: 1, height: 3, background: '#E8E1D8', borderRadius: 2, overflow: 'hidden' }}>
                  <motion.div
                    style={{ height: '100%', background: LANG_COLORS[i % LANG_COLORS.length], borderRadius: 2 }}
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.6, delay: 0.05 * i + 0.3 }}
                  />
                </div>
                <span style={{ fontSize: 11, fontFamily: '"DM Mono", monospace', color: '#888888', width: 32, textAlign: 'right' }}>{pct}%</span>
              </div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}
