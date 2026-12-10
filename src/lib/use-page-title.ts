import { useEffect } from 'react'
import { PROFILE } from '@/data/portfolio'

const SITE = `${PROFILE.first} ${PROFILE.last}`

/** Sets the browser tab title for the current page: "About · Owen Makhuwila", or the site name alone */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE}` : `${SITE} — Portfolio`
  }, [title])
}
