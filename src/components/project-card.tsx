import { useRef, useState } from 'react'
import type { PointerEvent, TouchEvent } from 'react'
import { Link } from 'react-router'
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import type { Variants } from 'motion/react'
import { ArrowUpRightIcon } from 'lucide-react'
import type { Project } from '@/data/projects'
import { cn } from '@/lib/utils'
import { useCentreFocus } from '@/lib/use-centre-focus'

/**
 * A project card with its screenshot, linking to the project's page. It tilts toward the pointer, the screenshot
 * zooms and a "View project" badge rises on hover. On a touch screen it tilts toward the finger, and the hover
 * state plays while the card crosses the middle of the screen. Tilt and zoom are off under reduced motion.
 */

const EASE = [0.16, 1, 0.3, 1] as const
const TILT = 7 // degrees at the card's edges
const SPRING = { stiffness: 220, damping: 22, mass: 0.6 }

const imageVariants: Variants = {
  rest: { scale: 1 },
  hover: { scale: 1.06 }
}

const badgeVariants: Variants = {
  rest: { opacity: 0, transform: 'translateY(12px)' },
  hover: { opacity: 1, transform: 'translateY(0px)' }
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduce = useReducedMotion()
  const cardRef = useRef<HTMLElement>(null)
  const focused = useCentreFocus(cardRef)

  // Pointer position over the card, from -0.5 to 0.5 on each axis, eased into a tilt
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [TILT, -TILT]), SPRING)
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-TILT, TILT]), SPRING)

  function tiltToward(element: HTMLElement, clientX: number, clientY: number) {
    if (reduce) return
    const rect = element.getBoundingClientRect()
    px.set(Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1) - 0.5)
    py.set(Math.min(Math.max((clientY - rect.top) / rect.height, 0), 1) - 0.5)
  }

  function settle() {
    px.set(0)
    py.set(0)
  }

  // A finger is followed with touch events, which keep arriving while the page scrolls under it
  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === 'mouse') tiltToward(event.currentTarget, event.clientX, event.clientY)
  }

  function handlePointerLeave(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === 'mouse') settle()
  }

  function handleTouch(event: TouchEvent<HTMLElement>) {
    const touch = event.touches[0]
    if (touch) tiltToward(event.currentTarget, touch.clientX, touch.clientY)
  }

  const page = `/projects/${project.slug}`
  const lead = project.client ?? project.status

  return (
    <m.article
      ref={cardRef}
      className={cn('pc-card', focused && 'is-focused')}
      initial='rest'
      animate={focused ? 'hover' : 'rest'}
      whileHover='hover'
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onTouchStart={handleTouch}
      onTouchMove={handleTouch}
      onTouchEnd={settle}
      onTouchCancel={settle}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
    >
      {/* The title below is the keyboard and screen-reader link; this one is for the pointer */}
      <Link to={page} className='pc-media' tabIndex={-1} aria-hidden>
        <ProjectMedia project={project} zoom={!reduce} />

        <span aria-hidden className='pc-shade' />

        <m.span aria-hidden className='pc-badge' variants={badgeVariants} transition={{ duration: 0.5, ease: EASE }}>
          View project
          <ArrowUpRightIcon className='size-4' strokeWidth={2} />
        </m.span>
      </Link>

      <div className='pc-body'>
        <div className='pc-top font-ea-mono'>
          <span className='pc-index'>{String(index + 1).padStart(2, '0')}</span>
          <span className='pc-muted'>{project.year}</span>
        </div>

        <h3 className='pc-title font-ea-display'>
          <Link to={page} className='pc-title-link'>
            {project.title}
          </Link>
        </h3>

        {lead && (
          <p className='pc-client'>
            {lead}
            {project.role && <span className='pc-muted'> · {project.role}</span>}
          </p>
        )}

        <p className='pc-muted pc-summary'>{project.summary}</p>

        <ul className='pc-tags' aria-label='Built with'>
          {project.stack.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {project.links.length > 0 && (
          <ul className='pc-links'>
            {project.links.map(link => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target='_blank'
                  rel='noreferrer'
                  className='ea-link inline-flex min-h-10 items-center gap-1'
                >
                  {link.label}
                  <ArrowUpRightIcon aria-hidden className='size-3.5' strokeWidth={2} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </m.article>
  )
}

/**
 * The project's screenshot over a cover in its colours. The cover is always underneath and shows until the
 * screenshot has loaded, so a missing screenshot (no file in public/projects yet) never shows as a broken image.
 * With zoom, the screenshot follows the card's hover variant.
 */
export function ProjectMedia({ project, zoom = false, eager = false }: { project: Project; zoom?: boolean; eager?: boolean }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <div aria-hidden className='pc-cover' style={{ background: project.colors.cover, color: project.colors.type }}>
        <span className='pc-cover-bar' style={{ background: project.colors.spine }} />
        <span className='pc-cover-title font-ea-display'>
          {project.coverLines.map(line => (
            <span key={line} className='block'>
              {line}
            </span>
          ))}
        </span>
      </div>

      {project.image && (
        <m.img
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          width={1600}
          height={1000}
          loading={eager ? 'eager' : 'lazy'}
          decoding='async'
          className='pc-image'
          variants={zoom ? imageVariants : undefined}
          transition={{ duration: 0.9, ease: EASE }}
          style={{ opacity: loaded ? 1 : 0 }}
          onLoad={() => setLoaded(true)}
        />
      )}
    </>
  )
}

export const PROJECT_CARD_CSS = `
.pc-grid {
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
}

.pc-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  border-radius: 14px;
  background: var(--color-ea-paper);
  transform-style: preserve-3d;
  will-change: transform;
  transition: box-shadow 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

@media (hover: hover) {
  .pc-card:hover {
    box-shadow: 0 30px 50px -32px rgb(23 20 18 / 0.55);
  }
}

.pc-card.is-focused {
  box-shadow: 0 30px 50px -32px rgb(23 20 18 / 0.55);
}

.pc-media {
  position: relative;
  display: block;
  aspect-ratio: 16 / 10;
  margin: 10px 10px 0;
  border-radius: 10px;
  overflow: hidden;
  isolation: isolate;
}

.pc-title-link {
  transition: color 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

@media (hover: hover) {
  .pc-card:hover .pc-title-link { color: var(--color-ea-accent); }
}

.pc-card.is-focused .pc-title-link { color: var(--color-ea-accent); }

.pc-title-link:focus-visible {
  outline: 2px solid var(--color-ea-accent);
  outline-offset: 3px;
}

.pc-media:focus-visible {
  outline: 2px solid var(--color-ea-accent);
  outline-offset: 3px;
}

.pc-cover,
.pc-image,
.pc-shade {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.pc-cover {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 14px;
  padding: 22px;
}

.pc-cover-bar {
  width: 44px;
  height: 6px;
  border-radius: 999px;
}

.pc-cover-title {
  font-size: clamp(30px, 3.4vw, 48px);
  font-weight: 900;
  line-height: 0.9;
  letter-spacing: -0.03em;
  text-transform: uppercase;
}

.pc-image {
  object-fit: cover;
  object-position: top center;
  transition: opacity 0.6s ease;
}

.pc-shade {
  background: linear-gradient(to top, rgb(23 20 18 / 0.35), transparent 45%);
  opacity: 0;
  transition: opacity 0.5s ease;
  pointer-events: none;
}

@media (hover: hover) {
  .pc-card:hover .pc-shade { opacity: 1; }
}

.pc-card.is-focused .pc-shade { opacity: 1; }

.pc-badge {
  position: absolute;
  right: 14px;
  bottom: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 999px;
  background: var(--color-ea-accent);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
}

.pc-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 12px;
  padding: 22px 26px 18px;
}

.pc-top {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
}

.pc-index {
  color: var(--color-ea-accent);
  font-weight: 600;
}

.pc-muted {
  color: var(--color-ea-muted);
  font-weight: 300;
}

.pc-title {
  font-size: clamp(22px, 2vw, 30px);
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.pc-client {
  font-size: 14px;
  font-weight: 600;
}

.pc-summary {
  line-height: 1.6;
}

.pc-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: auto;
  padding-top: 6px;
}

.pc-tags li {
  padding: 4px 10px;
  border: 1px solid rgb(23 20 18 / 0.14);
  border-radius: 999px;
  font-size: 12px;
  font-weight: 500;
}

.pc-links {
  display: flex;
  gap: 20px;
  font-size: 14px;
  font-weight: 600;
}

@media (prefers-reduced-motion: reduce) {
  .pc-card, .pc-image, .pc-shade { transition: none; }
}
`
