import { useEffect, useState } from 'react'
import type { RefObject } from 'react'

/**
 * On touch screens, which cannot hover, whether the element crosses the middle band of the viewport: the cue
 * that stands in for hover there, so a card lights up as it scrolls past the centre. Always false with a mouse.
 */
export function useCentreFocus(ref: RefObject<Element | null>) {
  const [focused, setFocused] = useState(false)

  useEffect(() => {
    const element = ref.current
    const touch = window.matchMedia('(hover: none)')

    if (!element) return

    let observer: IntersectionObserver | null = null

    const connect = () => {
      observer?.disconnect()
      observer = null
      setFocused(false)

      if (!touch.matches) return

      observer = new IntersectionObserver(([entry]) => setFocused(entry.isIntersecting), {
        rootMargin: '-40% 0px -40% 0px'
      })
      observer.observe(element)
    }

    connect()
    touch.addEventListener('change', connect)

    return () => {
      observer?.disconnect()
      touch.removeEventListener('change', connect)
    }
  }, [ref])

  return focused
}
