import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Github } from 'lucide-react'

const WORDS = ['portfolio', 'developer', 'engineer', 'profile']

function RotatingWord() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI(n => (n + 1) % WORDS.length), 2400)
    return () => clearInterval(t)
  }, [])
  return (
    <motion.span
      key={i}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4 }}
      style={{ color: '#E24A3B', fontStyle: 'italic', display: 'inline-block' }}
    >
      {WORDS[i]}
    </motion.span>
  )
}

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const fadeUp  = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } } }

export default function Hero() {
  const navigate = useNavigate()

  return (
    <section style={{ minHeight: '100vh', background: '#F4EFE8', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', paddingTop: 64 }}>

      {/* Dot grid */}
      <div className="dot-grid" style={{ position: 'absolute', inset: 0, opacity: 0.6, pointerEvents: 'none' }} />

      {/* Decorative abstract shapes */}
      <div style={{ position: 'absolute', top: 80, right: 60, width: 180, height: 180, borderRadius: '50%', border: '2px solid rgba(226,74,59,0.18)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 120, right: 100, width: 90, height: 90, borderRadius: '50%', background: 'rgba(226,74,59,0.1)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 160, right: 80, width: 50, height: 50, borderRadius: '50%', background: 'rgba(226,74,59,0.15)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: 120, left: 48, width: 110, height: 110, borderRadius: '50%', border: '1.5px solid rgba(26,26,26,0.1)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 220, left: 80, width: 36, height: 36, borderRadius: '50%', background: '#E8E1D8', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 32px', width: '100%', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <motion.div variants={stagger} initial="hidden" animate="show">


          {/* Headline */}
          <motion.h1 variants={fadeUp} style={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 900,
            fontSize: 'clamp(52px, 8vw, 92px)',
            lineHeight: 0.94,
            letterSpacing: '-0.04em',
            color: '#1A1A1A',
            marginBottom: 28,
          }}>
            Understand any<br />
            GitHub <RotatingWord /><br />
            in seconds.
          </motion.h1>

          {/* Subtext */}
          <motion.p variants={fadeUp} style={{
            fontSize: 18, color: '#555555', maxWidth: 540,
            margin: '0 auto 40px', lineHeight: 1.65,
            fontWeight: 400, fontFamily: 'Inter, sans-serif',
          }}>
            GitInsight AI analyzes GitHub profiles and returns a developer score,
            smart insights, growth graphs, and recruiter-ready reports — instantly.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate('/dashboard')}
              className="btn-primary"
              style={{ fontSize: 15, padding: '13px 28px', display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}
            >
              Analyze a profile <ArrowRight size={15} />
            </button>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="btn-secondary" style={{ fontSize: 15, padding: '12px 28px' }}>
              <Github size={15} /> View on GitHub
            </a>
          </motion.div>

          {/* Social proof */}
          <motion.p variants={fadeUp} style={{ marginTop: 32, fontSize: 12, color: '#AAAAAA', fontFamily: '"DM Mono", monospace', letterSpacing: '0.06em' }}>
            No account needed · No backend · 100% free
          </motion.p>

        </motion.div>
      </div>

      {/* Bottom fade */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 80, background: 'linear-gradient(to top, #F4EFE8, transparent)', pointerEvents: 'none' }} />
    </section>
  )
}