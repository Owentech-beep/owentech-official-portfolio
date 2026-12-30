import { memo, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { animate, motion, useMotionValue, useReducedMotion } from 'motion/react'
import useMeasure from 'react-use-measure'
import { cn } from '@/lib/utils'

/**
 * An endless strip of logos. It glides sideways, each logo floats a little out of step with its neighbours, and
 * everything pauses where it is while the pointer rests on the strip (or a finger holds it). Still under reduced
 * motion. The float is a CSS animation, so its 50-odd logos stay off the main thread.
 */

export type Logo = {
  src: string
  alt: string
  /** Optional name shown beside the logo */
  label?: string
}

type LogoMarqueeProps = {
  logos: Logo[]
  className?: string
  /** Space between logos in px */
  gap?: number
  /** Seconds for the strip to travel one full round of its content */
  duration?: number
}

const FLOAT_CSS = `
.lm-float { animation: lm-float 2.8s ease-in-out calc(var(--lm-index) * -0.35s) infinite; }
.lm-paused .lm-float { animation-play-state: paused; }
@keyframes lm-float {
  0%, 100% { transform: translateY(5px) rotate(-3deg); }
  50% { transform: translateY(-5px) rotate(3deg); }
}
@media (prefers-reduced-motion: reduce) { .lm-float { animation: none; } }
`

const LogoItem = memo(function LogoItem({ logo, index }: { logo: Logo; index: number }) {
  return (
    <span
      className='lm-item flex shrink-0 items-center gap-2.5 whitespace-nowrap'
      style={{ '--lm-index': index } as CSSProperties}
    >
      <img
        alt={logo.label ? '' : logo.alt}
        src={logo.src}
        width={24}
        height={24}
        loading='lazy'
        draggable={false}
        className='lm-float h-5 w-auto select-none'
      />
      {logo.label && <span className='text-base font-medium'>{logo.label}</span>}
    </span>
  )
})

export function LogoMarquee({ logos, className, gap = 42, duration = 60 }: LogoMarqueeProps) {
  const [ref, { width }] = useMeasure()
  const [paused, setPaused] = useState(false)
  const controls = useRef<ReturnType<typeof animate> | null>(null)
  const x = useMotionValue(0)
  const reduceMotion = useReducedMotion()

  // The strip holds two identical halves, so travelling one half and jumping back never shows a seam
  useEffect(() => {
    if (reduceMotion || width === 0) return

    controls.current = animate(x, [-(width + gap) / 2, 0], { ease: 'linear', duration, repeat: Infinity })

    return () => {
      controls.current?.stop()
      controls.current = null
    }
  }, [x, width, gap, duration, reduceMotion])

  // Runs after the effect above, so a strip that restarts (a resize) while held stays paused
  useEffect(() => {
    if (paused) controls.current?.pause()
    else controls.current?.play()
  }, [paused, width, gap, duration, reduceMotion])

  const hold = () => setPaused(true)
  const release = () => setPaused(false)

  const half = [...logos, ...logos]

  return (
    <div
      className={cn(
        'overflow-hidden py-4 mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]',
        paused && 'lm-paused',
        className
      )}
      onPointerEnter={hold}
      onPointerLeave={release}
      onPointerCancel={release}
    >
      <style>{FLOAT_CSS}</style>
      <motion.div ref={ref} className='flex w-max' style={{ x, gap }}>
        {[...half, ...half].map((logo, position) => (
          <LogoItem key={`${logo.alt}-${position}`} logo={logo} index={position % logos.length} />
        ))}
      </motion.div>
    </div>
  )
}
