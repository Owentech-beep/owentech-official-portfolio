import { useState } from 'react'
import type { MouseEvent } from 'react'
import { Navigate, Outlet, ScrollRestoration, useLocation, useNavigate } from 'react-router'
import { Elias } from '@/components/ui/elias-author-hero'
import { SectionsRoot, SiteFooter } from '@/components/portfolio-sections'
import { CV, LETTER, PORTRAITS, PROFILE } from '@/data/portfolio'
import { FEATURED } from '@/data/projects'

/**
 * The frame every page shares: the Elias theme and navbar on top, the page in the middle, the footer below.
 * The home page gets the full hero; every other page gets the navbar alone. The opening ink splash plays once,
 * on the first page load. On a phone or tablet the site always opens on the home page, even when the browser
 * reopens another page (as Safari does with the last page visited) or a direct link points elsewhere.
 */

const NAV = {
  left: [
    { label: 'About', href: '/about' },
    { label: 'Education', href: '/education' }
  ],
  right: [
    { label: 'Projects', href: '/projects' },
    { label: 'Contact', href: '/contact' }
  ]
}

// Same-site page links rendered as plain <a> (the hero's navbar, the footer) navigate inside the app instead of
// reloading the page. Files (the CV), new tabs, downloads and modified clicks are left to the browser.
function useInAppLinks() {
  const navigate = useNavigate()

  return (event: MouseEvent<HTMLElement>) => {
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const anchor = (event.target as HTMLElement).closest('a')
    if (!anchor || anchor.target || anchor.hasAttribute('download')) return

    const href = anchor.getAttribute('href')
    if (!href || !href.startsWith('/') || href.startsWith('//')) return
    if (/\.[a-z0-9]+($|[?#])/i.test(href)) return

    event.preventDefault()
    navigate(href)
  }
}

export function SiteLayout() {
  const { pathname } = useLocation()
  const handleClick = useInAppLinks()
  const isHome = pathname === '/'

  // Decided once, on the first load: a touch screen landing anywhere but home is sent home before anything
  // renders. Only that first load is redirected; once home, every other page opens normally
  const [startHome] = useState(() => pathname !== '/' && window.matchMedia('(hover: none)').matches)
  const [arrivedHome, setArrivedHome] = useState(false)
  if (startHome && isHome && !arrivedHome) setArrivedHome(true)
  const sendingHome = startHome && !arrivedHome && !isHome

  // Once the visitor moves to another page, the splash never plays again (state adjusted during render, so the
  // next page never mounts with the splash for a frame first)
  const [landingPath] = useState(startHome ? '/' : pathname)
  const [skipSplash, setSkipSplash] = useState(false)
  if (!sendingHome && pathname !== landingPath && !skipSplash) setSkipSplash(true)

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)
  const withActive = (links: typeof NAV.left) => links.map(link => ({ ...link, active: isActive(link.href) }))

  if (sendingHome) return <Navigate to='/' replace />

  return (
    // The click handler only catches link clicks bubbling up from inside (Enter on a link fires click too)
    <div onClick={handleClick}>
      <ScrollRestoration />
      <Elias
        variant={isHome ? 'full' : 'bar'}
        skipSplash={skipSplash}
        brand={{ name: PROFILE.first, href: '/' }}
        navLinks={{ left: withActive(NAV.left), right: withActive(NAV.right) }}
        navCta={{ label: 'Download CV', href: CV.href, download: CV.fileName }}
        navStatus={{ label: 'Open to work', detail: PROFILE.location }}
        name={{ first: PROFILE.first, last: PROFILE.last }}
        // MAKHUWILA is longer than the design's MONROE, so the lines are scaled to keep the composition intact
        nameScale={{ first: 0.91, last: 0.68 }}
        intro={{
          roles: ['Developer', 'Builder', 'Problem solver'],
          headline: ['Software that feels', 'thoughtful, fast', 'and human.'],
          description:
            'I design and build web apps for clients and for myself, from the first sketch to the deployed product.'
        }}
        portraits={PORTRAITS}
        books={FEATURED}
        bookCard={{ href: '/projects', open: 'Open', close: 'Close and show the next project', folio: '1' }}
        letter={LETTER}
        socialLinks={PROFILE.socials}
        motion={{ cursor: { readLabel: 'Open' } }}
      >
        <SectionsRoot>
          <Outlet />
          <SiteFooter />
        </SectionsRoot>
      </Elias>
    </div>
  )
}
