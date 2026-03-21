import { motion } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const { week, count } = payload[0].payload
  return (
    <div style={{ background: '#2E2E2E', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: '8px 12px' }}>
      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontFamily: '"DM Mono", monospace', marginBottom: 2 }}>{week}</div>
      <div style={{ fontSize: 13, color: '#F4EFE8', fontFamily: '"DM Mono", monospace', fontWeight: 500 }}>{count} commits</div>
    </div>
  )
}

export default function GrowthGraph({ commitHistory }) {
  const hasActivity = commitHistory.some(w => w.count > 0)
  const total = commitHistory.reduce((s, w) => s + w.count, 0)
  const peak  = Math.max(...commitHistory.map(w => w.count))

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
      style={{ background: '#FDFAF6', border: '1px solid #D6CEC3', borderRadius: 20, padding: 24, boxShadow: '0 1px 4px rgba(26,26,26,0.06)', height: '100%' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#888888' }}>
          Commit Activity
        </span>
        <div style={{ display: 'flex', gap: 16 }}>
          <span style={{ fontSize: 11, fontFamily: '"DM Mono", monospace', color: '#888888' }}>{total} total</span>
          <span style={{ fontSize: 11, fontFamily: '"DM Mono", monospace', color: '#888888' }}>peak {peak}</span>
        </div>
      </div>

      {!hasActivity ? (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 130, color: '#AAAAAA', fontSize: 14, fontFamily: 'Inter, sans-serif' }}>
          No public commits in the last year
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={130}>
          <AreaChart data={commitHistory} margin={{ top: 8, right: 0, left: -28, bottom: 0 }}>
            <defs>
              <linearGradient id="redGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#E24A3B" stopOpacity={0.18} />
                <stop offset="95%" stopColor="#E24A3B" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="week"
              tick={{ fill: '#AAAAAA', fontSize: 10, fontFamily: 'DM Mono' }}
              tickLine={false} axisLine={false} interval={12}
              tickFormatter={v => v.slice(0, 7)} />
            <YAxis
              tick={{ fill: '#AAAAAA', fontSize: 10, fontFamily: 'DM Mono' }}
              tickLine={false} axisLine={false} allowDecimals={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="count"
              stroke="#E24A3B" strokeWidth={2}
              fill="url(#redGrad)"
              dot={false}
              activeDot={{ r: 4, fill: '#E24A3B', stroke: '#FDFAF6', strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </motion.div>
  )
}
