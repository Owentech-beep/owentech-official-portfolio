import { m, useReducedMotion } from 'motion/react'
import type { Variants } from 'motion/react'
import { cn } from '@/lib/utils'

type SplitMaskTextProps = {
  text: string
  className?: string
  /** Seconds before the first letter rises */
  delay?: number
}

const EASE = [0.16, 1, 0.3, 1] as const

const LETTER: Variants = {
  hidden: { y: '110%' },
  shown: { y: '0%', transition: { duration: 0.9, ease: EASE } }
}

/**
 * Heading text split into letters that rise one after another out of a mask around each word, the first time it
 * scrolls into view. Screen readers get the text once, whole. Under reduced motion it shows at once.
 */
export const SplitMaskText = ({ text, className, delay = 0 }: SplitMaskTextProps) => {
  const reduce = useReducedMotion()
  const words = text.split(' ')

  return (
    <span className={cn('block', className)}>
      <span className='sr-only'>{text}</span>
      <m.span
        aria-hidden
        className='block'
        initial={reduce ? false : 'hidden'}
        whileInView='shown'
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ delayChildren: delay, staggerChildren: 0.025 }}
      >
        {words.map((word, index) => (
          <span key={`${word}-${index}`}>
            {/* The mask reaches a little past the letters so overshoot and punctuation are never cut */}
            <span className='-mb-[0.1em] inline-flex overflow-clip pb-[0.1em]'>
              {[...word].map((letter, position) => (
                <m.span key={position} className='inline-block' variants={LETTER}>
                  {letter}
                </m.span>
              ))}
            </span>
            {index < words.length - 1 && ' '}
          </span>
        ))}
      </m.span>
    </span>
  )
}
