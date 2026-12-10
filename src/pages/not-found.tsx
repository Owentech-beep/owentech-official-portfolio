import { Reveal } from '@/components/portfolio-sections'
import { InkButton } from '@/components/ui/elias-author-hero'
import { usePageTitle } from '@/lib/use-page-title'

export default function NotFoundPage() {
  usePageTitle('Page not found')

  return (
    <section className='ps-section'>
      <Reveal className='ps-wrap ps-notfound'>
        <p className='ps-eyebrow'>
          <span className='ps-index'>404</span>
          <span aria-hidden className='text-ea-accent'>
            /
          </span>
          Page not found
        </p>
        <h1 className='ps-title font-ea-display'>This page doesn&apos;t exist.</h1>
        <p className='ps-muted ps-notfound-copy'>The link may be old or mistyped. Let&apos;s get you back on track.</p>
        <InkButton label='Back to home' href='/' />
      </Reveal>
    </section>
  )
}
