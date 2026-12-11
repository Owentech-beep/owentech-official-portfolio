import { useRef } from 'react'
import type { MotionValue } from 'motion/react'
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react'

type ScrollRevealTextProps = {
  text: string
  className?: string
  /** Opacity of a word before the scroll reaches it */
  from?: number
}

/**
 * A paragraph split into words that light up one after another as it scrolls through the viewport: each word
 * fades from faint to full while the paragraph travels from the bottom of the screen to just above its middle.
 * Under reduced motion the text shows whole.
 */
export const ScrollRevealText = ({ text, className, from = 0.15 }: ScrollRevealTextProps) => {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.55'] })

  const words = text.split(' ')

  return (
    <p ref={ref} className={className}>
      {reduce ? text : words.map((word, index) => (
        <Word
          key={`${word}-${index}`}
          progress={scrollYProgress}
          range={[index / words.length, (index + 1) / words.length]}
          from={from}
        >
          {word}
        </Word>
      ))}
    </p>
  )
}

type WordProps = { children: string; progress: MotionValue<number>; range: [number, number]; from: number }

const Word = ({ children, progress, range, from }: WordProps) => {
  const opacity = useTransform(progress, range, [from, 1])

  return (
    <>
      <m.span style={{ opacity }}>{children}</m.span>{' '}
    </>
  )
}
