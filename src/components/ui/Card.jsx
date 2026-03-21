import { cn } from '@/lib/utils'

export function Card({ className, children, dark = false, ...props }) {
  return (
    <div
      className={cn(
        dark
          ? 'bg-ink text-bg rounded-2xl p-6'
          : 'bg-bg-card border border-ink/[0.08] rounded-2xl p-6',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ className, children, ...props }) {
  return <div className={cn('mb-5', className)} {...props}>{children}</div>
}

export function CardTitle({ className, children, dark = false, ...props }) {
  return (
    <h3
      className={cn(
        'font-body font-semibold text-[11px] tracking-widest uppercase',
        dark ? 'text-bg/40' : 'text-ink3',
        className
      )}
      {...props}
    >
      {children}
    </h3>
  )
}
