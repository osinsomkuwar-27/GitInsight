export default function StripedBackground({ children }) {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Striped background */}
      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(0,0,0,0.03) 60px, rgba(0,0,0,0.03) 61px)',
        pointerEvents: 'none',
      }} />
      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>
    </div>
  )
}