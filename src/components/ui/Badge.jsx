import { cn } from '@/lib/utils'

export function Badge({ className, variant = 'default', children, ...props }) {
  const variants = {
    default:   'bg-accent/10 text-accent border border-accent/20',
    secondary: 'bg-ink/[0.06] text-ink2 border border-ink/10',
    success:   'bg-emerald-600/10 text-emerald-700 border border-emerald-600/20',
    warning:   'bg-amber-500/10 text-amber-700 border border-amber-500/20',
    danger:    'bg-accent/10 text-accent border border-accent/20',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold font-body tracking-wide',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
