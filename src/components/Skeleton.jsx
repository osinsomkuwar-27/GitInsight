export function Skeleton({ style = {} }) {
  return (
    <div className="shimmer" style={{ borderRadius: 8, ...style }} />
  )
}

export function SkeletonProfile() {
  return (
    <div style={{ background: '#FDFAF6', border: '1px solid #D6CEC3', borderRadius: 20, padding: 28, display: 'flex', gap: 24 }}>
      <Skeleton style={{ width: 80, height: 80, borderRadius: 14, flexShrink: 0 }} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Skeleton style={{ height: 24, width: 200 }} />
        <Skeleton style={{ height: 14, width: 130 }} />
        <Skeleton style={{ height: 14, width: 300 }} />
        <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
          {[...Array(4)].map((_, i) => <Skeleton key={i} style={{ height: 32, width: 60 }} />)}
        </div>
      </div>
    </div>
  )
}

export function SkeletonCard({ style = {} }) {
  return (
    <div style={{ background: '#FDFAF6', border: '1px solid #D6CEC3', borderRadius: 20, padding: 24, ...style }}>
      <Skeleton style={{ height: 12, width: 120, marginBottom: 20 }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} style={{ height: 14, width: `${85 - i * 10}%` }} />
        ))}
      </div>
    </div>
  )
}
