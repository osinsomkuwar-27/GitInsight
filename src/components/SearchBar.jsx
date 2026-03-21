import { useState } from 'react'
import { Search } from 'lucide-react'

export default function SearchBar({ onSearch, loading }) {
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (value.trim()) onSearch(value.trim())
  }

  return (
    <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: 520 }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        background: '#FDFAF6',
        border: `1.5px solid ${focused ? '#E24A3B' : '#D6CEC3'}`,
        borderRadius: 12, padding: '4px 4px 4px 18px',
        boxShadow: focused ? '0 0 0 3px rgba(226,74,59,0.08)' : '0 1px 4px rgba(26,26,26,0.06)',
        transition: 'all 0.2s ease',
      }}>
        <span style={{ fontFamily: '"DM Mono", monospace', color: '#E24A3B', fontSize: 17, userSelect: 'none', lineHeight: 1 }}>@</span>
        <input
          style={{
            flex: 1, background: 'none', border: 'none', outline: 'none',
            color: '#1A1A1A', fontFamily: '"DM Mono", monospace', fontSize: 15,
            padding: '10px 0', letterSpacing: '0.01em',
          }}
          value={value}
          onChange={e => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="username"
          autoFocus autoComplete="off" spellCheck={false}
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !value.trim()}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: loading || !value.trim() ? '#D6CEC3' : '#E24A3B',
            color: loading || !value.trim() ? '#888888' : 'white',
            border: 'none', borderRadius: 8,
            padding: '10px 20px',
            fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 14,
            cursor: loading || !value.trim() ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s ease',
            whiteSpace: 'nowrap',
          }}
          onMouseEnter={e => { if (!loading && value.trim()) e.currentTarget.style.background = '#C73E30' }}
          onMouseLeave={e => { if (!loading && value.trim()) e.currentTarget.style.background = '#E24A3B' }}
        >
          {loading
            ? <span style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.7s linear infinite' }} />
            : <Search size={14} />
          }
          {loading ? 'Analyzing' : 'Analyze'}
        </button>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </form>
  )
}
