import { Eyebrow, Reveal } from '@/components/portfolio-sections'
import { InkButton } from '@/components/ui/elias-author-hero'
import { SplitMaskText } from '@/components/ui/split-mask-text'
import { usePageTitle } from '@/lib/use-page-title'

export default function NotFoundPage() {
  usePageTitle('Page not found')

  return (
    <section className='ps-section'>
      <Reveal className='ps-wrap ps-notfound'>
        <Eyebrow index='404'>Page not found</Eyebrow>
        <h1 className='ps-title font-ea-display'>
          <SplitMaskText text="This page doesn't exist." delay={0.1} />
        </h1>
        <p className='ps-muted ps-notfound-copy'>The link may be old or mistyped. Let&apos;s get you back on track.</p>
        <InkButton label='Back to home' href='/' />
      </Reveal>
    </section>
  )
}
