import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import CountUp from 'react-countup'

const STATS = [
  { value: 5000, suffix: '+', label: 'API calls / hour',  sub: 'authenticated' },
  { value: 52,   suffix: '',  label: 'Weeks of history',  sub: 'commit data'   },
  { value: 100,  suffix: '',  label: 'Developer score',   sub: 'max possible'  },
  { value: 0,    suffix: '',  label: 'Backend required',  sub: 'pure frontend' },
]

export default function StatsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section ref={ref} style={{ background: '#E8E1D8', padding: '72px 32px', borderTop: '1px solid #D6CEC3', borderBottom: '1px solid #D6CEC3' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 40 }} className="grid-cols-2 md:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: i * 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            {/* Number */}
            <div style={{ fontFamily: '"Playfair Display", serif', fontWeight: 900, fontSize: 52, lineHeight: 1, letterSpacing: '-0.04em', color: '#1A1A1A' }}>
              {inView ? <CountUp end={s.value} duration={1.6} delay={i * 0.1} separator="," /> : '0'}
              <span style={{ color: '#E24A3B' }}>{s.suffix}</span>
            </div>

            {/* Red bar */}
            <div style={{ height: 3, background: '#D6CEC3', borderRadius: 2, overflow: 'hidden' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={inView ? { width: s.value === 0 ? '8%' : '100%' } : {}}
                transition={{ duration: 0.8, delay: i * 0.1 + 0.2, ease: 'easeOut' }}
                style={{ height: '100%', background: '#E24A3B', borderRadius: 2 }}
              />
            </div>

            <div>
              <div style={{ fontWeight: 600, fontSize: 14, color: '#1A1A1A', fontFamily: 'Inter, sans-serif' }}>{s.label}</div>
              <div style={{ fontSize: 12, color: '#888888', fontFamily: '"DM Mono", monospace', marginTop: 2 }}>{s.sub}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
