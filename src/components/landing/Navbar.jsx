import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isLanding = location.pathname === '/'

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(244,239,232,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid #D6CEC3' : '1px solid transparent',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: '#E24A3B', fontSize: 20, fontFamily: '"Playfair Display", serif', fontWeight: 900 }}>◈</span>
          <span style={{ fontFamily: '"Playfair Display", serif', fontWeight: 800, fontSize: 17, color: '#1A1A1A', letterSpacing: '-0.02em' }}>GitInsight</span>
          <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', color: '#E24A3B', background: '#FDECEA', border: '1px solid #F5C4BE', borderRadius: 4, padding: '2px 6px', fontFamily: 'Inter, sans-serif' }}>AI</span>
        </Link>

        {/* Nav links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          {isLanding && (
            <>
              {['Features', 'How it works'].map(l => (
                <a key={l}
                  href={`#${l.toLowerCase().replace(/ /g, '-')}`}
                  className="link-underline"
                  style={{ fontSize: 14, fontWeight: 500, color: '#555555', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = '#1A1A1A'}
                  onMouseLeave={e => e.target.style.color = '#555555'}
                >
                  {l}
                </a>
              ))}
            </>
          )}
        </div>

        {/* CTA */}
        <Link
          to={location.pathname === '/dashboard' ? '/' : '/dashboard'}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '9px 20px', borderRadius: 10,
            fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 14,
            transition: 'all 0.2s ease',
            ...(location.pathname === '/dashboard'
              ? { background: 'transparent', color: '#1A1A1A', border: '1.5px solid #1A1A1A' }
              : { background: '#E24A3B', color: 'white', border: '1.5px solid #E24A3B', boxShadow: '0 2px 8px rgba(226,74,59,0.25)' }
            )
          }}
          onMouseEnter={e => {
            if (location.pathname === '/dashboard') { e.currentTarget.style.background = '#1A1A1A'; e.currentTarget.style.color = 'white' }
            else { e.currentTarget.style.background = '#C73E30' }
          }}
          onMouseLeave={e => {
            if (location.pathname === '/dashboard') { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#1A1A1A' }
            else { e.currentTarget.style.background = '#E24A3B' }
          }}
        >
          {location.pathname === '/dashboard' ? 'Back Home' : 'Analyze →'}
        </Link>
      </div>
    </motion.nav>
  )
}
