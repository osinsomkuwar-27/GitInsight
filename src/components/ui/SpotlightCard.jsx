import { useRef, useState } from 'react'
import { cn } from '@/lib/utils'

export function SpotlightCard({ className, children, ...props }) {
  const divRef = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)

  function handleMouseMove(e) {
    const rect = divRef.current?.getBoundingClientRect()
    if (!rect) return
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={cn(
        'relative overflow-hidden bg-bg-card border border-ink/[0.08] rounded-2xl p-6 transition-colors hover:border-ink/[0.16]',
        className
      )}
      {...props}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(280px circle at ${position.x}px ${position.y}px, rgba(217,79,61,0.06), transparent 70%)`,
        }}
      />
      {children}
    </div>
  )
}
