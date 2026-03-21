import { cn } from '@/lib/utils'

export function AnimatedBorderCard({ className, children, ...props }) {
  return (
    <div className={cn('relative group', className)} {...props}>
      <div
        className="absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: 'linear-gradient(135deg, rgba(217,79,61,0.5), rgba(232,112,95,0.2), rgba(217,79,61,0.5))',
          backgroundSize: '200% 200%',
          animation: 'gradientShift 3s ease infinite',
        }}
      />
      <div className="relative bg-bg-card rounded-2xl p-6 border border-ink/[0.08]">
        {children}
      </div>
      <style>{`
        @keyframes gradientShift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  )
}
