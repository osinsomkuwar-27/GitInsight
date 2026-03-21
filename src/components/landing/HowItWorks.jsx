import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Search, Cpu, BarChart2 } from 'lucide-react'

const STEPS = [
  { n: '01', icon: Search,   title: 'Enter a username',          desc: 'Type any public GitHub username. No login, no OAuth, no setup required.' },
  { n: '02', icon: Cpu,      title: 'We analyze in parallel',    desc: 'Three API calls fire simultaneously — profile, repos, events — sub-second results.' },
  { n: '03', icon: BarChart2, title: 'Get your report',          desc: 'Score, 5+ insights, language breakdown, commit graph, and top repos — all at once.' },
]

export default function HowItWorks() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="how-it-works" ref={ref} style={{ background: '#DDD5C8', padding: '100px 32px', borderTop: '1px solid #D6CEC3', borderBottom: '1px solid #D6CEC3' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <span className="section-label" style={{ display: 'block', marginBottom: 12 }}>How it works</span>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontWeight: 900, fontSize: 'clamp(36px, 5vw, 52px)', letterSpacing: '-0.03em', color: '#1A1A1A', margin: 0 }}>
            Three steps to full analysis
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24, position: 'relative' }}>
          {/* Connector line */}
          <div style={{ position: 'absolute', top: 28, left: '18%', right: '18%', height: 1, background: 'linear-gradient(90deg, rgba(226,74,59,0.2), rgba(226,74,59,0.5), rgba(226,74,59,0.2))', pointerEvents: 'none' }} />

          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 16 }}
            >
              <div style={{
                width: 56, height: 56, borderRadius: 14,
                background: '#FDECEA', border: '1px solid #F5C4BE',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                position: 'relative', zIndex: 1,
                boxShadow: '0 2px 8px rgba(226,74,59,0.12)',
              }}>
                <s.icon size={22} style={{ color: '#E24A3B' }} />
              </div>
              <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 11, color: '#888888', letterSpacing: '0.1em' }}>{s.n}</span>
              <h3 style={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: 20, letterSpacing: '-0.02em', color: '#1A1A1A', margin: 0 }}>{s.title}</h3>
              <p style={{ fontSize: 14, color: '#555555', lineHeight: 1.65, margin: 0, maxWidth: 260, fontFamily: 'Inter, sans-serif' }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
