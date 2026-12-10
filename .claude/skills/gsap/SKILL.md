---
name: gsap
description: Reference for GSAP 3 (GreenSock) in React 19 + Vite + TypeScript, with @gsap/react's useGSAP hook. Use whenever writing or changing GSAP code: gsap.to/from/fromTo/set, timelines and the position parameter, eases, stagger, ScrollTrigger (scrub, pin, snap, toggleActions), SplitText, gsap.context, gsap.matchMedia (including prefers-reduced-motion), quickTo/quickSetter, and React cleanup. Based on gsap.com docs (v3.15), read 2026-12-10.
---

# GSAP 3 in React

Source: https://gsap.com/docs/v3/ and https://gsap.com/resources/React, read 2026-12-10 (docs show v3.15). Check the docs page for any API not covered here.

## This project

- GSAP is **not installed** yet. Install with `npm install gsap @gsap/react` before using it.
- The site already animates with Motion (`motion/react`). Keep using Motion for component enter/exit, hover and in-view reveals. Reach for GSAP when you need pinned scroll sequences (ScrollTrigger `pin`/`scrub`), SplitText, or long choreographed timelines.
- Never animate the same property of the same element with both libraries.
- Always provide a reduced-motion path (`gsap.matchMedia`, below).

## Licensing

GSAP is now 100% free for all users, thanks to Webflow, including the former Club plugins (ScrollTrigger, SplitText, Draggable, MorphSVG...). All plugins are on public npm; the old private `npm.greensock.com` registry is no longer maintained (use 3.13+). Check https://gsap.com/community/terms-of-use/ for the exact terms.

## Imports and registration

```ts
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP) // once, at module scope
```

Registering prevents tree-shaking from dropping plugins; registering twice is harmless. Types ship in `gsap/types`.

## Tweens

```ts
gsap.to('.box', { x: 100, rotation: 360, duration: 1, ease: 'power2.out' })
gsap.from('.card', { y: 40, autoAlpha: 0, duration: 0.6, stagger: 0.08 })
gsap.fromTo(el, { x: -100 }, { x: 100, duration: 1 })
gsap.set(el, { xPercent: -50, autoAlpha: 0 })
```

Common vars: `duration` (default 0.5), `ease` (default `'power1.out'`), `delay`, `repeat` (`-1` = forever), `repeatDelay`, `yoyo`, `stagger`, `overwrite` (`false | true | 'auto'`), `paused`, `immediateRender`, `startAt`, `keyframes`, `onStart/onUpdate/onComplete/onRepeat/onReverseComplete`, `id`.

- Transform shorthands: `x`, `y`, `xPercent`, `yPercent`, `scale`, `rotation`, `autoAlpha` (opacity + visibility).
- Values: relative `'+=20'`, function `(index, target, targets) => ...`, random `'random(-100, 100, 5)'`.
- Global defaults: `gsap.defaults({ duration: 0.6, ease: 'power2.out' })`.

### Stagger

`stagger: 0.1`, or an object: `{ each | amount, from: 'start' | 'center' | 'edges' | 'random' | 'end' | index, grid: [rows, cols] | 'auto', axis, ease }`, or a function `(i, target, list) => seconds`.

## Timelines

```ts
const tl = gsap.timeline({ defaults: { duration: 0.6, ease: 'power2.out' } })
tl.from('.title', { y: 30, autoAlpha: 0 })
  .from('.sub', { y: 20, autoAlpha: 0 }, '<0.15')   // 0.15s after the previous one starts
  .to('.card', { rotation: 360 }, '>-0.2')          // overlap the previous end by 0.2s
  .addLabel('outro', '+=0.5')
  .to('.card', { scale: 0.9 }, 'outro')
```

Position parameter: `3` (absolute), `'+=1'`/`'-=1'` (relative to timeline end), `'label'`, `'label+=2'`, `'<'` (start of previous), `'>'` (end of previous), `'<0.5'`, `'>-0.2'`.

Control: `play`, `pause`, `resume`, `reverse`, `restart`, `seek`, `progress`, `timeScale`, `tweenTo(label)`, `kill`, `revert`, `then` (Promise). Nest with `master.add(intro(), '+=1')`. Child tweens inherit `defaults` (opt out with `inherit: false`).

## Eases

`none`, `power1`-`power4`, `back`, `bounce`, `circ`, `elastic`, `expo`, `sine`, `steps(n)`, each with `.in`, `.out`, `.inOut` (e.g. `'power3.inOut'`, `'expo.out'`). Plugins: `CustomEase`, `CustomBounce`, `CustomWiggle`; EasePack: `rough`, `slow`, `expoScale`.

## ScrollTrigger

```ts
gsap.from('.panel', {
  y: 60, autoAlpha: 0,
  scrollTrigger: { trigger: '.panel', start: 'top 80%', toggleActions: 'play none none reverse' }
})

const tl = gsap.timeline({
  scrollTrigger: { trigger: '.story', start: 'top top', end: '+=1500', scrub: 1, pin: true, snap: 'labels' }
})
```

- `start`/`end`: `'<trigger edge> <viewport edge>'`, e.g. `'top bottom'` (default start), `'center center'`, `'bottom 80%'`, `'top bottom-=100px'`, `'+=500'`, `'clamp(top bottom)'`, or a number/function.
- `toggleActions`: four of `play pause resume reset restart complete reverse none` for onEnter, onLeave, onEnterBack, onLeaveBack (default `'play none none none'`).
- `scrub: true | seconds`, `pin: true | element`, `pinSpacing`, `snap` (number, array, `'labels'`, or `{ snapTo, duration, delay, ease }`), `markers` (dev only), `once`, `scroller`, `horizontal`, `invalidateOnRefresh`.
- Callbacks: `onEnter`, `onLeave`, `onEnterBack`, `onLeaveBack`, `onToggle`, `onUpdate(self)` (`self.progress`, `self.direction`, `self.isActive`).
- Standalone: `ScrollTrigger.create({...})`; lists: `ScrollTrigger.batch('.item', { onEnter: els => gsap.to(els, { autoAlpha: 1, stagger: 0.1 }) })`.
- Call `ScrollTrigger.refresh()` after layout changes it cannot see (late images, fonts, collapsed sections). Create triggers in page order.
- Pinning: animate the pinned element's children, not the pinned element. A transform or `will-change: transform` on an ancestor breaks pinning.

## SplitText

```ts
SplitText.create('.headline', {
  type: 'words, lines',
  mask: 'lines',
  autoSplit: true,               // re-splits on font load and width change
  onSplit: self => gsap.from(self.lines, { yPercent: 100, duration: 0.8, stagger: 0.06 })
})
```

`type` (`'chars, words, lines'`), `mask`, `autoSplit` + `onSplit` (return the animation so it is carried over on re-split), `aria` (`'auto'` default), `linesClass: 'line++'`. Instance: `chars`, `words`, `lines`, `revert()`. Wait for fonts (`autoSplit` or `document.fonts.ready`); avoid `text-wrap: balance` on split text.

## React: useGSAP

```tsx
const container = useRef<HTMLDivElement>(null)

useGSAP(() => {
  gsap.from('.card', { y: 24, autoAlpha: 0, stagger: 0.08 })   // reverted automatically on unmount
}, { scope: container })                                      // '.card' only matches inside container

return <div ref={container}>...</div>
```

- Replaces `useEffect` for GSAP. Everything created in the callback is recorded in a `gsap.context()` and reverted on unmount, which also handles StrictMode's double-run.
- Config: `scope`, `dependencies` (default `[]`), `revertOnUpdate` (revert and re-run when dependencies change). A returned function runs as cleanup.
- Event handlers must be wrapped so they are scoped and reverted:

```tsx
const { contextSafe } = useGSAP({ scope: container })
const onClick = contextSafe(() => gsap.to('.icon', { rotation: '+=180' }))
```

- Read `ref.current` inside the callback (after mount), never during render.

## gsap.context (without the hook)

`const ctx = gsap.context(() => { ... }, scopeEl)`, later `ctx.revert()`. `ctx.add(fn)` records later work. useGSAP is a wrapper around this.

## Responsive and reduced motion: gsap.matchMedia

```ts
useGSAP(() => {
  const mm = gsap.matchMedia()
  mm.add(
    { isDesktop: '(min-width: 1024px)', reduceMotion: '(prefers-reduced-motion: reduce)' },
    ctx => {
      const { isDesktop, reduceMotion } = ctx.conditions as { isDesktop: boolean; reduceMotion: boolean }
      if (reduceMotion) return                  // no motion: leave content in its final state
      gsap.from('.hero-line', { yPercent: 100, stagger: 0.05, duration: isDesktop ? 1 : 0.6 })
    }
  )
  return () => mm.revert()
}, { scope: container })
```

Everything created inside a query is reverted when it stops matching. Do not wrap matchMedia in another context.

## Pointer-follow: quickTo / quickSetter

```ts
const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' })
const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' })
window.addEventListener('pointermove', e => { xTo(e.clientX); yTo(e.clientY) })

const setX = gsap.quickSetter(el, 'x', 'px') // instant, no tween
```

Create them once (inside useGSAP), numeric properties only (no relative or random values).

## Performance and pitfalls

- Animate transforms and `autoAlpha`, not layout properties. Use one timeline with position parameters instead of chains of `delay`s.
- Use `quickTo`/`quickSetter` for per-event updates.
- `from()` tweens render immediately; under StrictMode without cleanup they double up. Use useGSAP or `ctx.revert()`.
- Unscoped selectors match the whole document; pass `scope`.
- Kill/revert standalone ScrollTriggers created outside a context.
- `markers: true` is for development only.
