import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { BarChart3, Brain, TrendingUp, Users, Code2, Zap } from 'lucide-react'

const FEATURES = [
  { icon: BarChart3,  title: 'Developer Score',    desc: 'A 0–100 score calculated from activity, stars, repo quality, consistency, and tech diversity.',  dark: true  },
  { icon: Brain,      title: 'Smart Insights',     desc: 'AI-style insights — "Strong frontend profile", "Low collaboration signals" — auto-generated.',      dark: false },
  { icon: TrendingUp, title: 'Growth Graph',       desc: 'Visual commit history over 52 weeks. See exactly when a developer is active or in a dry spell.',    dark: false },
  { icon: Code2,      title: 'Language Breakdown', desc: 'Visual breakdown of every language across all public repos, ranked by usage percentage.',            dark: true  },
  { icon: Users,      title: 'Recruiter Mode',     desc: 'Toggle between developer and recruiter view for hire/no-hire recommendations.',                      dark: false, soon: true },
  { icon: Zap,        title: 'Instant Results',    desc: 'All 3 GitHub API calls fire in parallel via Promise.all for sub-second analysis.',                   dark: false },
]

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }
const fadeUp  = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } } }

export default function Features() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="features" ref={ref} style={{ background: '#F4EFE8', padding: '100px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: 64, maxWidth: 600 }}
        >
          <span className="section-label" style={{ display: 'block', marginBottom: 12 }}>Features</span>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontWeight: 900, fontSize: 'clamp(36px, 5vw, 52px)', letterSpacing: '-0.03em', color: '#1A1A1A', lineHeight: 1.05, margin: '0 0 16px' }}>
            Everything you need to<br />evaluate a developer
          </h2>
          <p style={{ fontSize: 16, color: '#555555', lineHeight: 1.65, fontFamily: 'Inter, sans-serif', margin: 0 }}>
            Built for engineers doing hiring research, developers building portfolios, and anyone curious about GitHub activity.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}
        >
          {FEATURES.map(f => (
            <motion.div key={f.title} variants={fadeUp}>
              <div
                style={{
                  padding: 28, borderRadius: 16, height: '100%', position: 'relative',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  cursor: 'default',
                  ...(f.dark
                    ? { background: '#2E2E2E', boxShadow: '0 2px 8px rgba(0,0,0,0.15), 0 8px 24px rgba(0,0,0,0.1)' }
                    : { background: '#FDFAF6', border: '1px solid #D6CEC3', boxShadow: '0 1px 4px rgba(26,26,26,0.06)' }
                  ),
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = f.dark ? '0 8px 24px rgba(0,0,0,0.25)' : '0 4px 16px rgba(26,26,26,0.1)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = f.dark ? '0 2px 8px rgba(0,0,0,0.15)' : '0 1px 4px rgba(26,26,26,0.06)' }}
              >
                {f.soon && (
                  <span style={{ position: 'absolute', top: 20, right: 20, fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', color: '#C73E30', background: '#FDECEA', border: '1px solid #F5C4BE', borderRadius: 4, padding: '2px 6px', fontFamily: 'Inter, sans-serif' }}>SOON</span>
                )}
                {/* Icon */}
                <div style={{ width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20,
                  background: f.dark ? 'rgba(226,74,59,0.15)' : '#FDECEA',
                  border: f.dark ? '1px solid rgba(226,74,59,0.2)' : '1px solid #F5C4BE',
                }}>
                  <f.icon size={18} style={{ color: '#E24A3B' }} />
                </div>
                <h3 style={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: 18, letterSpacing: '-0.02em', marginBottom: 10, margin: '0 0 10px', color: f.dark ? '#F4EFE8' : '#1A1A1A' }}>
                  {f.title}
                </h3>
                <p style={{ fontSize: 14, lineHeight: 1.65, margin: 0, color: f.dark ? 'rgba(244,239,232,0.55)' : '#555555', fontFamily: 'Inter, sans-serif' }}>
                  {f.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
