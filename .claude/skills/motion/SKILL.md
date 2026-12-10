---
name: motion
description: Reference for Motion for React (formerly Framer Motion; package `motion`, imports from `motion/react`). Use whenever writing or changing animation in React with Motion: the motion/m components, initial/animate/exit, variants and stagger, gestures (whileHover, whileTap, whileInView, drag), AnimatePresence, LazyMotion, layout animations, scroll-linked effects (useScroll, useTransform, useSpring), useAnimate/animate(), and reduced-motion handling. Based on motion.dev/docs, checked against the installed motion 15.0.2.
---

# Motion for React

Source: https://motion.dev/docs, read 2026-12-10, plus the installed package (motion 15.0.2). When in doubt, check the docs page for that API or the types in `node_modules/motion-dom/dist/index.d.ts`.

## This project

- `motion` ^15 is installed. Import from `motion/react` (never `framer-motion`, which is the legacy name).
- The hero (`src/components/ui/elias-author-hero.tsx`) wraps the page in `<LazyMotion features={domAnimation}>` and uses `m.*` components. Inside that tree use `m.div` (from `motion/react`, or `import * as m from 'motion/react-m'`), not `motion.div`, to keep the bundle small.
- `domAnimation` covers animations, variants, exit, hover/tap/focus and in-view. Drag and `layout`/`layoutId` need `domMax`. If you add those, switch the features or use `motion.*` outside the LazyMotion tree.
- Always respect reduced motion (see below). Prefer `transform`/`opacity`; the existing code animates `transform: 'translateY(...)'` strings and `clipPath`.

## Imports

```ts
import {
  motion, m, AnimatePresence, LazyMotion, domAnimation, domMax, MotionConfig, LayoutGroup,
  useMotionValue, useTransform, useSpring, useMotionTemplate, useMotionValueEvent,
  useScroll, useInView, useAnimate, useReducedMotion, useIsPresent, usePresence,
  animate, stagger
} from 'motion/react'
```

- `motion/react-m`: `import * as m from 'motion/react-m'` (the light component for LazyMotion).
- `motion/react-client`: for React Server Components only (not needed in Vite).
- `motion` (root): vanilla JS `animate`, `scroll`, `inView`, `stagger`, easing helpers such as `cubicBezier`.

## The motion component

`motion.div`, `motion.li`, `motion.svg`, `motion.circle`, etc. Behaves like the element plus animation props. Animating does not re-render React.

| Prop | Meaning |
|---|---|
| `initial` | Start state: object, variant label(s), or `false` (render `animate` values, no entrance). |
| `animate` | Target; re-animates whenever it changes. |
| `exit` | Target when removed (needs `AnimatePresence`). |
| `transition` | Default transition for this component. |
| `variants` | Named targets (see Variants). |
| `custom` | Data for dynamic variants. |
| `style` | Accepts MotionValues and independent transforms (`x`, `scale`, `rotate`, `originX`...). |
| `onUpdate`, `onAnimationStart`, `onAnimationComplete` | Callbacks. |

Animatable: any CSS value (including `filter`, `clipPath`, `maskImage`, colours, CSS variables), independent transforms `x y z scale scaleX scaleY rotate rotateX rotateY skewX skewY`, `width/height` to and from `"auto"`. Keyframes: `x: [0, 100, 0]` (`null` = current value), with `transition.times`.

Custom components: `const MotionCard = motion.create(Card)` at module scope (never inside render). In React 19 the component receives `ref` as a prop and must pass it to the DOM node.

## Transitions

```tsx
<motion.div
  animate={{ x: 100, opacity: 1 }}
  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
/>
<motion.div animate={{ scale: 1.1 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} />
```

- Defaults: physical values (`x`, `scale`) use springs; visual values (`opacity`, colour) use a tween.
- Tween: `duration`, `ease` (`'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | 'circOut' | 'backOut' | 'anticipate'`, a cubic-bezier array, or a function), `delay`, `repeat` (`Infinity`), `repeatType` (`'loop' | 'reverse' | 'mirror'`), `repeatDelay`, `times`.
- Spring: `type: 'spring'` with `stiffness`, `damping`, `mass`, or `bounce` + `visualDuration`.
- Per-value transitions: `transition={{ opacity: { duration: 0.2 }, default: { type: 'spring' } }}`.
- Precedence: transition inside a target (e.g. in `whileHover`) > component `transition` > `<MotionConfig transition>`.

## Variants and stagger

```tsx
const list = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { when: 'beforeChildren', delayChildren: stagger(0.08) } }
}
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }

<motion.ul variants={list} initial='hidden' whileInView='visible' viewport={{ once: true }}>
  {items.map(i => <motion.li key={i.id} variants={item} />)}
</motion.ul>
```

- Labels propagate to `motion` children that have `variants`.
- `staggerChildren` still works but is **deprecated**: use `delayChildren: stagger(interval)` (`stagger(0.1, { from: 'last' })` also works).
- Dynamic variants: `visible: (i: number) => ({ opacity: 1, transition: { delay: i * 0.1 } })` with `custom={i}`.

## Gestures

- `whileHover`, `whileTap`, `whileFocus` (follows `:focus-visible`), `whileDrag`, `whileInView`. Each takes a target or variant label; the element returns to `animate`/`initial` afterwards.
- Callbacks: `onHoverStart/End`, `onTapStart/onTap/onTapCancel`, `onPan/onPanStart/onPanEnd` (`info.point/delta/offset/velocity`), `onDragStart/onDrag/onDragEnd`.
- Tapping is keyboard accessible (Enter).
- Drag (needs `domMax` under LazyMotion): `drag` (`true | 'x' | 'y'`), `dragConstraints` (px object or a ref), `dragElastic`, `dragMomentum`, `dragSnapToOrigin`, `dragControls` via `useDragControls()`. Set CSS `touch-action` for touch.

## In view (scroll-triggered)

```tsx
<motion.section
  initial={{ opacity: 0, y: 24 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.3, margin: '0px 0px -10% 0px' }}
/>
```

`viewport`: `once`, `amount` (`'some' | 'all' | 0..1`), `margin`, `root` (ref to a scroll container). Hook form: `const inView = useInView(ref, { once: true })`.

## Scroll-linked

```tsx
const ref = useRef<HTMLDivElement>(null)
const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
const y = useTransform(scrollYProgress, [0, 1], [-80, 80])
const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })
return <motion.div ref={ref} style={{ y }} />
```

- `useScroll` returns `scrollX`, `scrollY`, `scrollXProgress`, `scrollYProgress` (plus `scrollXLength`/`scrollYLength`). Options: `container`, `target`, `axis`, `offset` (default `['start start', 'end end']`; keywords `start/center/end`, 0-1, %, px, vh).
- Progress bar: `<motion.div style={{ scaleX: scrollYProgress, originX: 0 }} />`.
- Direction: `useMotionValueEvent(scrollY, 'change', v => v > scrollY.getPrevious()!)`.

## Motion values

- `useMotionValue(0)`: `.get()`, `.set(v)`, `.jump(v)`, `.getPrevious()`. Setting does not re-render.
- `useTransform(value, input, output, { clamp, ease })`, or `useTransform(() => a.get() * b.get())`. Clamps by default.
- `useSpring(valueOrNumber, { stiffness, damping, mass })`: follows another value with spring physics.
- `useMotionTemplate\`blur(${blur}px)\``: builds a string MotionValue (used in the hero for masks and CSS variables).
- Render a MotionValue as text: `<motion.span>{count}</motion.span>`.

## AnimatePresence

```tsx
<AnimatePresence mode='wait' initial={false}>
  {open && <motion.div key='panel' initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />}
</AnimatePresence>
```

- The condition goes **inside** AnimatePresence; children need stable unique `key`s (not array index).
- `mode`: `'sync'` (default), `'wait'` (one child at a time), `'popLayout'` (exiting child leaves the flow; custom children must forward `ref`; parent must be positioned).
- Props: `initial={false}`, `custom`, `onExitComplete`, `propagate`. Hooks: `useIsPresent()`, `usePresence()` → `[isPresent, safeToRemove]`, `usePresenceData()`.

## Layout animations (need `domMax` under LazyMotion)

- `layout` animates size/position changes caused by re-renders; `layoutId` animates between two components (shared element). `layout='position'` for images/text that should not stretch.
- Wrap siblings that affect each other in `<LayoutGroup>`. Add `layoutScroll` to scroll containers and `layoutRoot` to fixed ancestors. Not supported on SVG or `display: inline`.

## Imperative

```tsx
const [scope, animate] = useAnimate()
useEffect(() => {
  const controls = animate([[scope.current, { opacity: 1 }], ['li', { y: 0 }, { delay: stagger(0.05) }]])
  return () => controls.stop()
}, [animate, scope])
```

`animate(motionValue | element | selector, target, options)` returns controls with `stop()`, `play()`, `pause()`, `speed`, `time`, and is awaitable.

## Reduced motion (required in this project)

- `const reduce = useReducedMotion()` and branch: e.g. `initial={reduce ? false : { opacity: 0, y: 24 }}`, `style={{ y: reduce ? 0 : y }}`, no autoplaying loops.
- Or wrap a tree in `<MotionConfig reducedMotion='user'>`: transform and layout animations are disabled; opacity and colour still animate.

## Performance

- Cheapest: `transform` (`x`, `y`, `scale`, `rotate`) and `opacity`; also `filter`, `clipPath`. Avoid animating `width/height/top/left/padding`; use `layout` or transforms.
- Animating CSS variables is not hardware accelerated.
- Use MotionValues (not React state) for per-frame values like pointer position.
- Fake `box-shadow` with `filter: drop-shadow()` and radius with `clipPath: inset(0 round 12px)` when animating them.

## Pitfalls

- `exit` only works on direct children of AnimatePresence.
- `motion.create()` inside render remounts every render.
- Omitting `initial` reads the start from the DOM; `initial={false}` skips the entrance.
- `motion.*` inside `<LazyMotion strict>` throws; use `m.*`.
- Drag/layout silently do nothing with only `domAnimation` loaded.
