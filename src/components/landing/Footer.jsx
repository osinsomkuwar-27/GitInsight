import { Link } from 'react-router-dom'
import { Github } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{ background: '#E8E1D8', borderTop: '1px solid #D6CEC3', padding: '48px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: '#E24A3B', fontFamily: '"Playfair Display", serif', fontWeight: 900, fontSize: 18 }}>◈</span>
          <span style={{ fontFamily: '"Playfair Display", serif', fontWeight: 800, fontSize: 16, color: '#1A1A1A', letterSpacing: '-0.02em' }}>GitInsight</span>
          <span style={{ fontSize: 9, fontWeight: 700, color: '#E24A3B', background: '#FDECEA', border: '1px solid #F5C4BE', borderRadius: 4, padding: '2px 5px', fontFamily: 'Inter, sans-serif', letterSpacing: '0.08em' }}>AI</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          {[['Dashboard', '/dashboard'], ['Features', '#features']].map(([label, href]) => (
            href.startsWith('/')
              ? <Link key={label} to={href} className="link-underline" style={{ fontSize: 14, fontWeight: 500, color: '#555555', transition: 'color 0.2s', fontFamily: 'Inter, sans-serif' }}
                  onMouseEnter={e => e.target.style.color = '#1A1A1A'}
                  onMouseLeave={e => e.target.style.color = '#555555'}
                >{label}</Link>
              : <a key={label} href={href} className="link-underline" style={{ fontSize: 14, fontWeight: 500, color: '#555555', transition: 'color 0.2s', fontFamily: 'Inter, sans-serif' }}
                  onMouseEnter={e => e.target.style.color = '#1A1A1A'}
                  onMouseLeave={e => e.target.style.color = '#555555'}
                >{label}</a>
          ))}
          <a href="https://github.com" target="_blank" rel="noreferrer" style={{ color: '#555555', transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = '#1A1A1A'}
            onMouseLeave={e => e.currentTarget.style.color = '#555555'}>
            <Github size={16} />
          </a>
        </div>

        <p style={{ fontSize: 12, color: '#AAAAAA', fontFamily: '"DM Mono", monospace', letterSpacing: '0.04em', margin: 0 }}>
          React + Vite · GitHub API · No backend
        </p>
      </div>
    </footer>
  )
}
