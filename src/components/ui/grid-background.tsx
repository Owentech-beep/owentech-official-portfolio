import { cn } from '@/lib/utils'

/**
 * A faint 40px grid with a soft magenta glow below the centre, drawn behind a section's content. Place it as the
 * first child of a positioned element with `isolation: isolate`; it fills that element and ignores the pointer.
 */
export const GridBackground = ({ className }: { className?: string }) => (
  <div
    aria-hidden
    className={cn(
      'pointer-events-none absolute inset-0 -z-10',
      'bg-[linear-gradient(to_right,rgba(71,85,105,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(71,85,105,0.15)_1px,transparent_1px),radial-gradient(circle_at_50%_60%,rgba(236,72,153,0.15)_0%,rgba(168,85,247,0.05)_40%,transparent_70%)]',
      'bg-[size:40px_40px,40px_40px,100%_100%]',
      className
    )}
  />
)
