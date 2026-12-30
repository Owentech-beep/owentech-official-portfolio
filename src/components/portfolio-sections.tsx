import { useRef } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { m, useReducedMotion } from 'motion/react'
import { ArrowRightIcon } from 'lucide-react'
import { InkButton } from '@/components/ui/elias-author-hero'
import { LogoMarquee } from '@/components/ui/logo-marquee'
import { ContactForm } from '@/components/contact-form'
import { GridBackground } from '@/components/ui/grid-background'
import { ScrollRevealText } from '@/components/ui/scroll-reveal-text'
import { SplitMaskText } from '@/components/ui/split-mask-text'
import { PROJECT_CARD_CSS, ProjectCard } from '@/components/project-card'
import HalftoneWordmarkFooter from '@/components/ui/halftone-wordmark-footer'
import { ABOUT, COURSES, CV, EDUCATION, PROFILE, TECH_LOGOS } from '@/data/portfolio'
import { CLIENT_PROJECTS, PERSONAL_PROJECTS, SAAS_PRODUCTS } from '@/data/projects'
import type { Project } from '@/data/projects'
import { useCentreFocus } from '@/lib/use-centre-focus'
import { cn } from '@/lib/utils'

/**
 * The portfolio's sections: about, education, courses, tech stack, projects, contact and the footer. Pages (src/pages)
 * pick the ones they need and number them with `index`. They render inside <Elias> so they share its tokens
 * (colours, fonts) and its ink button; wrap them in <SectionsRoot>, which injects their styles (prefixed ps-).
 */

const EASE = [0.16, 1, 0.3, 1] as const

const YEAR = new Date().getFullYear()

// The footer's colours and faces match the page; canvas needs real font names, not CSS variables
const FOOTER_PALETTE = { background: '#171412', ink: '#f6f4f0', warm: '#ff4829' }

type IndexProps = { index: string }

// Rises into place once, the first time it scrolls into view; appears at once under reduced motion
export const Reveal = ({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) => {
  const reduce = useReducedMotion()

  return (
    <m.div
      className={className}
      initial={reduce ? false : { opacity: 0, transform: 'translateY(24px)' }}
      whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ delay, duration: 0.9, ease: EASE }}
    >
      {children}
    </m.div>
  )
}

/**
 * The small label above a section title: a large accent number, a slanted accent stroke and the label in a pill with a
 * softly pulsing dot. Without an index, only the pill.
 */
export const Eyebrow = ({ index, children, className }: { index?: string; children: ReactNode; className?: string }) => (
  <p className={cn('ps-eyebrow', className)}>
    {index && (
      <>
        <span className='ps-index font-ea-display'>{index}</span>
        <span aria-hidden className='ps-slash' />
      </>
    )}
    <span className='ps-label font-ea-mono'>{children}</span>
  </p>
)

export const SectionHead = ({
  index,
  eyebrow,
  title,
  as: Heading = 'h2'
}: {
  index: string
  eyebrow: string
  title: string
  /** h1 when the section opens its page */
  as?: 'h1' | 'h2'
}) => (
  <div className='ps-head'>
    <Reveal>
      <Eyebrow index={index}>{eyebrow}</Eyebrow>
    </Reveal>
    <Heading className='ps-title font-ea-display'>
      <SplitMaskText text={title} delay={0.1} />
    </Heading>
  </div>
)

// A text link to another page, with an arrow that nudges forward on hover
export const MoreLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className='ps-more ea-link'>
    {children}
    <ArrowRightIcon aria-hidden className='size-4' strokeWidth={2} />
  </Link>
)

/* ------------------------------ About ------------------------------ */

/** With preview, only the statement and first paragraph, and a link to the About page */
export const About = ({ index, preview = false, first = false }: IndexProps & { preview?: boolean; first?: boolean }) => (
  <section id='about' className='ps-section'>
    <GridBackground />
    <div className='ps-wrap ps-split'>
      <SectionHead
        index={index}
        eyebrow='About me'
        title={`Hello, I'm ${PROFILE.first}.`}
        as={first ? 'h1' : 'h2'}
      />

      <div className='ps-split-body'>
        <ScrollRevealText text={ABOUT.statement} className='ps-statement' />
        <div className='ps-prose'>
          {(preview ? ABOUT.paragraphs.slice(0, 1) : ABOUT.paragraphs).map(paragraph => (
            <ScrollRevealText key={paragraph} text={paragraph} />
          ))}
        </div>
        {preview ? (
          <Reveal delay={0.2} className='ps-cv'>
            <MoreLink to='/about'>More about me</MoreLink>
          </Reveal>
        ) : (
          <>
            <Reveal delay={0.2}>
              <dl className='ps-facts'>
                {ABOUT.facts.map(fact => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.3} className='ps-cv'>
              <InkButton label={CV.label} href={CV.href} download={CV.fileName} />
            </Reveal>
          </>
        )}
      </div>
    </div>
  </section>
)

/* ---------------------------- Education ---------------------------- */

type Credential = { key: string; period: string; title: string; source: string; description: string }

// The numbered rows shared by Education and Courses: period, title, then where it came from and a line about it
const CredentialRows = ({ items }: { items: Credential[] }) => (
  <ol className='ps-rows'>
    {items.map((item, position) => (
      <CredentialRow key={item.key} item={item} delay={position * 0.06} />
    ))}
  </ol>
)

// On a touch screen the row takes its hover look while it crosses the middle of the screen
const CredentialRow = ({ item, delay }: { item: Credential; delay: number }) => {
  const ref = useRef<HTMLLIElement>(null)
  const focused = useCentreFocus(ref)

  return (
    <li ref={ref} className={cn(focused && 'is-focused')}>
      <Reveal delay={delay} className='ps-edu'>
        <span className='ps-edu-period font-ea-mono'>{item.period}</span>
        <h3 className='ps-edu-title font-ea-display'>{item.title}</h3>
        <div className='ps-edu-body'>
          <p className='ps-edu-school'>{item.source}</p>
          <p className='ps-muted'>{item.description}</p>
        </div>
      </Reveal>
    </li>
  )
}

export const EducationSection = ({ index, first = false }: IndexProps & { first?: boolean }) => (
  <section id='education' className='ps-section'>
    <div className='ps-wrap'>
      <SectionHead index={index} eyebrow='Education' title='Where I learned' as={first ? 'h1' : 'h2'} />
      <CredentialRows
        items={EDUCATION.map(item => ({
          key: `${item.qualification}-${item.period}`,
          period: item.period,
          title: item.qualification,
          source: item.institution,
          description: item.description
        }))}
      />
    </div>
  </section>
)

/* ----------------------------- Courses ----------------------------- */

export const CoursesSection = ({ index }: IndexProps) => (
  <section id='courses' className='ps-section'>
    <div className='ps-wrap'>
      <SectionHead index={index} eyebrow='Courses & bootcamps' title='Always learning' />
      <CredentialRows
        items={COURSES.map(course => ({
          key: course.title,
          period: course.platform,
          title: course.title,
          source: course.instructor,
          description: course.description
        }))}
      />
    </div>
  </section>
)

/* ---------------------------- Tech stack ---------------------------- */

export const StackSection = ({ index }: IndexProps) => (
  <section id='stack' className='ps-section ps-stack-section'>
    <div className='ps-wrap'>
      <SectionHead index={index} eyebrow='Tech stack' title='What I build with' />
    </div>

    {/* Screen readers get the tools once as a list; the moving band (which repeats them) is hidden from them */}
    <ul className='sr-only'>
      {TECH_LOGOS.map(logo => (
        <li key={logo.alt}>{logo.alt}</li>
      ))}
    </ul>
    <Reveal className='ps-marquee'>
      <div aria-hidden>
        <LogoMarquee logos={TECH_LOGOS} gap={72} className='py-[clamp(32px,4vw,52px)]' />
      </div>
    </Reveal>
  </section>
)

/* ----------------------------- Projects ----------------------------- */

const ProjectGrid = ({ projects }: { projects: Project[] }) => (
  <div className='pc-grid'>
    {projects.map((project, position) => (
      <Reveal key={project.slug} delay={position * 0.08}>
        <ProjectCard project={project} index={position} />
      </Reveal>
    ))}
  </div>
)

export const PersonalProjects = ({ index }: IndexProps) => (
  <section id='personal' className='ps-section'>
    <div className='ps-wrap'>
      <SectionHead index={index} eyebrow='Personal projects' title='Built for curiosity' />
      <ProjectGrid projects={PERSONAL_PROJECTS} />
    </div>
  </section>
)

export const SaasProducts = ({ index }: IndexProps) => (
  <section id='saas' className='ps-section'>
    <div className='ps-wrap'>
      <SectionHead index={index} eyebrow='My own products' title='Real SaaS products' />
      <ProjectGrid projects={SAAS_PRODUCTS} />
    </div>
  </section>
)

/** With more, a link to the Projects page under the cards */
export const ClientProjects = ({ index, first = false, more = false }: IndexProps & { first?: boolean; more?: boolean }) => (
  <section id='work' className='ps-section'>
    <div className='ps-wrap'>
      <SectionHead index={index} eyebrow='Client work' title='Real projects, real clients' as={first ? 'h1' : 'h2'} />
      <ProjectGrid projects={CLIENT_PROJECTS} />
      {more && (
        <Reveal className='ps-more-row'>
          <MoreLink to='/projects'>All projects</MoreLink>
        </Reveal>
      )}
    </div>
  </section>
)

/* ----------------------------- Contact ----------------------------- */

export const Contact = ({ index, first = false }: IndexProps & { first?: boolean }) => {
  const Heading = first ? 'h1' : 'h2'

  return (
    <section id='contact' className='ps-contact bg-ea-ink text-ea-page'>
      <div className='ps-wrap'>
        <Reveal>
          <Eyebrow index={index} className='ps-eyebrow-light'>
            Contact
          </Eyebrow>
          <Heading className='ps-contact-title font-ea-display'>
            <SplitMaskText text="Let's build" delay={0.1} />
            <SplitMaskText text='something.' delay={0.35} className='text-ea-accent' />
          </Heading>
        </Reveal>
        <div className='ps-contact-grid'>
          <Reveal delay={0.15} className='ps-contact-side'>
            <p className='ps-contact-copy'>
              Have a project, a role or an idea? Send me a message and I usually reply within a day.
            </p>
            <a href={`mailto:${PROFILE.email}`} className='ea-link ps-contact-email'>
              {PROFILE.email}
            </a>
            <InkButton label={CV.label} href={CV.href} download={CV.fileName} />
          </Reveal>
          <Reveal delay={0.25}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------- Footer ----------------------------- */

export const SiteFooter = () => (
  <HalftoneWordmarkFooter
    wordmark='owentech'
    label='OwenTech'
    meta={`© ${YEAR} ${PROFILE.first} ${PROFILE.last} · ${PROFILE.location}`}
    columns={[
      {
        title: 'Navigate',
        links: [
          { label: 'About', href: '/about' },
          { label: 'Education', href: '/education' },
          { label: 'Projects', href: '/projects' },
          { label: 'Contact', href: '/contact' }
        ]
      },
      {
        title: 'Elsewhere',
        links: PROFILE.socials.map(link => ({ ...link, external: true }))
      },
      {
        title: 'Contact',
        links: [
          { label: PROFILE.email, href: `mailto:${PROFILE.email}` },
          { label: CV.label, href: CV.href, download: CV.fileName }
        ]
      }
    ]}
    palette={FOOTER_PALETTE}
    fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif"
    fontWeight={900}
    monoFamily="'IBM Plex Mono', ui-monospace, monospace"
    height='clamp(420px, 20vw + 300px, 900px)'
  />
)

/** Wraps a page's sections and injects their styles once */
export const SectionsRoot = ({ children }: { children: ReactNode }) => (
  <div className='ps-root'>
    <style>{SECTIONS_CSS + PROJECT_CARD_CSS}</style>
    {children}
  </div>
)

/* ----------------------------- Styles ----------------------------- */

const SECTIONS_CSS = `
.ps-root {
  --ps-gutter: 16px;
  --ps-line: rgb(23 20 18 / 0.14);
  color: var(--color-ea-ink);
  font-family: var(--font-ea-sans);
}

@media (min-width: 640px) { .ps-root { --ps-gutter: 24px; } }
@media (min-width: 1024px) { .ps-root { --ps-gutter: 40px; } }

.ps-wrap {
  width: min(100% - 2 * var(--ps-gutter), 1440px);
  margin-inline: auto;
}

.ps-section {
  padding-block: clamp(72px, 10vw, 140px);
  position: relative;
  isolation: isolate;
  border-top: 1px solid var(--ps-line);
  scroll-margin-top: 0;
}

.ps-head {
  margin-bottom: clamp(36px, 5vw, 64px);
}

.ps-eyebrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-bottom: 22px;
  color: var(--color-ea-ink);
}

/* The number: large and in the accent colour, so it reads as a mark rather than text */
/* On a dark section: light text and pill, the number and dot stay in the accent colour */
.ps-eyebrow.ps-eyebrow-light {
  color: var(--color-ea-page);
}

.ps-eyebrow-light .ps-label {
  border-color: color-mix(in oklab, var(--color-ea-page) 35%, transparent);
  background: color-mix(in oklab, var(--color-ea-page) 8%, transparent);
}

.ps-index {
  font-size: clamp(30px, 3.4vw, 46px);
  font-weight: 900;
  line-height: 0.8;
  letter-spacing: -0.05em;
  color: var(--color-ea-accent);
  font-variant-numeric: tabular-nums;
}

.ps-slash {
  width: 2px;
  height: 1.9em;
  border-radius: 2px;
  background: var(--color-ea-accent);
  transform: rotate(22deg);
}

.ps-label {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 7px 14px 7px 12px;
  border: 1px solid color-mix(in oklab, currentColor 22%, transparent);
  border-radius: 999px;
  background: color-mix(in oklab, currentColor 4%, transparent);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.ps-label::before {
  content: '';
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: var(--color-ea-accent);
  box-shadow: 0 0 0 0 color-mix(in oklab, var(--color-ea-accent) 45%, transparent);
  animation: ps-pulse 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite;
}

@keyframes ps-pulse {
  0% { box-shadow: 0 0 0 0 color-mix(in oklab, var(--color-ea-accent) 45%, transparent); }
  70%, 100% { box-shadow: 0 0 0 7px transparent; }
}

@media (prefers-reduced-motion: reduce) {
  .ps-label::before { animation: none; }
}

.ps-title {
  font-size: clamp(40px, 7vw, 104px);
  font-weight: 900;
  line-height: 0.9;
  letter-spacing: -0.035em;
  text-transform: uppercase;
  text-wrap: balance;
}

.ps-muted {
  color: var(--color-ea-muted);
  font-weight: 300;
  line-height: 1.6;
}

/* About: the heading on the left, the story on the right */
@media (min-width: 1024px) {
  .ps-split {
    display: grid;
    grid-template-columns: 5fr 7fr;
    gap: 64px;
  }

  .ps-split .ps-head {
    position: sticky;
    top: 40px;
    align-self: start;
  }
}

.ps-statement {
  font-size: clamp(26px, 3.2vw, 44px);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.015em;
  text-wrap: balance;
}

.ps-statement::after {
  content: '';
  display: block;
  width: 52px;
  height: 2px;
  margin-block: 28px;
  background: var(--color-ea-accent);
}

.ps-prose {
  display: grid;
  gap: 16px;
  max-width: 60ch;
  color: var(--color-ea-ink);
  font-size: 17px;
  font-weight: 600;
  line-height: 1.65;
}

.ps-facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1px;
  margin-top: 40px;
  border: 1px solid var(--ps-line);
  border-radius: 10px;
  overflow: hidden;
  background: var(--ps-line);
}

.ps-facts > div {
  padding: 18px 20px;
  background: var(--color-ea-page);
}

.ps-facts dt {
  color: var(--color-ea-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.ps-facts dd {
  margin-top: 6px;
  font-size: 17px;
  font-weight: 500;
}

/* Rows separated by hairlines: education */
.ps-rows > li {
  border-top: 1px solid var(--ps-line);
}

.ps-rows > li:last-child {
  border-bottom: 1px solid var(--ps-line);
}

.ps-edu {
  display: grid;
  gap: 10px;
  padding-block: 28px;
}

.ps-edu-period {
  color: var(--color-ea-accent);
  font-size: 14px;
}

.ps-edu-title {
  font-size: clamp(22px, 2.6vw, 36px);
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.ps-edu-school {
  font-size: 17px;
  font-weight: 500;
}

@media (min-width: 900px) {
  .ps-edu {
    grid-template-columns: 180px 1.1fr 1fr;
    align-items: baseline;
    gap: 32px;
  }
}

/* Hovering a qualification washes the row in orange: a tint sweeps in from the left and the title turns orange */
.ps-edu {
  position: relative;
  isolation: isolate;
  padding-inline: 16px;
  transition: padding 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.ps-edu::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-left: 3px solid var(--color-ea-accent);
  background: color-mix(in oklab, var(--color-ea-accent) 9%, transparent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.ps-edu-title {
  transition: color 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

@media (hover: hover) {
  .ps-edu:hover {
    padding-left: 28px;
  }

  .ps-edu:hover::before {
    transform: scaleX(1);
  }

  .ps-edu:hover .ps-edu-title {
    color: var(--color-ea-accent);
  }
}

.is-focused > .ps-edu {
  padding-left: 28px;
}

.is-focused > .ps-edu::before {
  transform: scaleX(1);
}

.is-focused > .ps-edu .ps-edu-title {
  color: var(--color-ea-accent);
}

@media (prefers-reduced-motion: reduce) {
  .ps-edu,
  .ps-edu::before,
  .ps-edu-title {
    transition: none;
  }
}

.ps-stack-section {
  padding-bottom: 0;
}

/* The tech stack band: large logos and names; the next section's top rule closes it */
.ps-marquee {
  border-top: 1px solid var(--ps-line);
  color: var(--color-ea-ink);
}

.ps-marquee img {
  height: clamp(30px, 3.2vw, 46px);
  width: auto;
}

.ps-marquee img + span {
  font-family: var(--font-ea-display);
  font-size: clamp(22px, 2.6vw, 38px);
  font-weight: 900;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  transition: color 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

/* The logo under the pointer grows and its name turns orange, while the strip holds still */
.ps-marquee .lm-item {
  transition: scale 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@media (hover: hover) {
  .ps-marquee .lm-item:hover { scale: 1.1; }
  .ps-marquee .lm-item:hover img + span { color: var(--color-ea-accent); }
}

@media (prefers-reduced-motion: reduce) {
  .ps-marquee .lm-item,
  .ps-marquee img + span { transition: none; }
}

.ps-marquee img + span,
.ps-marquee img {
  flex-shrink: 0;
}

.ps-marquee span:has(> img) {
  gap: clamp(12px, 1.2vw, 18px);
}

/* Contact: the page turns to ink, like the opening splash */
.ps-contact {
  padding-block: clamp(80px, 12vw, 160px);
  scroll-margin-top: 0;
}

.ps-contact-title {
  font-size: clamp(56px, 13vw, 200px);
  font-weight: 900;
  line-height: 0.85;
  letter-spacing: -0.04em;
  text-transform: uppercase;
}

.ps-contact-grid {
  display: grid;
  gap: 56px;
  margin-top: clamp(40px, 6vw, 72px);
}

@media (min-width: 1024px) {
  .ps-contact-grid {
    grid-template-columns: 5fr 7fr;
    gap: 64px;
  }
}

.ps-contact-side {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
}

.ps-contact-email {
  font-size: clamp(18px, 1.6vw, 22px);
  font-weight: 500;
  overflow-wrap: anywhere;
}

.ps-cv {
  margin-top: 32px;
}

.ps-more {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.ps-more svg {
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

@media (hover: hover) {
  .ps-more:hover svg { transform: translateX(4px); }
}

@media (hover: none) {
  .ps-more:active svg { transform: translateX(4px); }
}

.ps-more-row {
  display: flex;
  justify-content: flex-end;
  margin-top: 32px;
}

.ps-contact-copy {
  max-width: 36ch;
  color: color-mix(in oklab, var(--color-ea-page) 70%, transparent);
  font-size: 18px;
  font-weight: 300;
  line-height: 1.55;
}

/* The ink button inverted for the dark page: outlined in cream, flooding with cream on hover */
.ps-contact .ea-cta {
  height: 56px;
  padding-inline: 26px 7px;
  --ea-cta-mark: 42px;
  border-color: rgb(246 244 240 / 0.4);
  color: var(--color-ea-page);
  font-size: 14px;
  text-transform: none;
  letter-spacing: 0.02em;
}

.ps-contact .ea-cta::before {
  right: calc(7px + var(--ea-cta-mark) / 2);
  background: var(--color-ea-page);
  transform: scale(0);
}

@media (hover: hover) {
  .ps-contact .ea-cta:hover {
    border-color: var(--color-ea-page);
    color: var(--color-ea-ink);
  }

  .ps-contact .ea-cta:hover::before {
    transform: scale(16);
  }
}

@media (hover: none) {
  .ps-contact .ea-cta:active {
    border-color: var(--color-ea-page);
    color: var(--color-ea-ink);
  }

  .ps-contact .ea-cta:active::before {
    transform: scale(16);
  }
}

.ps-contact .ea-cta:focus-visible {
  color: var(--color-ea-ink);
}

.ps-contact .ea-cta:focus-visible::before {
  transform: scale(16);
}

/* A project's page */
.pp-back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  margin-bottom: 28px;
  font-size: 14px;
  font-weight: 600;
}

.pp-media {
  margin: 0;
  aspect-ratio: 16 / 9;
  border-radius: 14px;
}

.pp-media .pc-cover-title {
  font-size: clamp(44px, 8vw, 120px);
}

.pp-body {
  display: grid;
  gap: 40px;
  margin-top: clamp(40px, 5vw, 64px);
}

@media (min-width: 1024px) {
  .pp-body {
    grid-template-columns: 5fr 7fr;
    gap: 64px;
    align-items: start;
  }
}

.pp-facts {
  margin-top: 0;
  grid-template-columns: 1fr;
}

.pp-summary::after {
  margin-block: 28px 24px;
}

.pp-label {
  margin-bottom: 12px;
  color: var(--color-ea-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.pp-tags {
  margin-top: 0;
  padding-top: 0;
}

.pp-links {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  margin-top: 28px;
}

.pp-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  font-size: 15px;
  font-weight: 600;
}

.pp-next {
  display: grid;
  gap: 16px;
  margin-top: clamp(72px, 10vw, 120px);
  padding-top: 28px;
  border-top: 1px solid var(--ps-line);
}

.pp-next .ps-eyebrow {
  margin-bottom: 0;
}

.pp-next-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.pp-next-title {
  font-size: clamp(32px, 6vw, 88px);
  font-weight: 900;
  line-height: 0.9;
  letter-spacing: -0.035em;
  text-transform: uppercase;
  transition: color 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

@media (hover: hover) {
  .pp-next-title:hover { color: var(--color-ea-accent); }
}

@media (hover: none) {
  .pp-next-title:active { color: var(--color-ea-accent); }
}

/* The 404 page */
.ps-notfound {
  display: grid;
  justify-items: start;
  gap: 24px;
  min-height: 50svh;
  align-content: center;
}

.ps-notfound-copy {
  max-width: 44ch;
  font-size: 18px;
}
`
