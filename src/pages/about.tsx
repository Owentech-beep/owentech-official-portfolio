import { About, StackSection } from '@/components/portfolio-sections'
import { usePageTitle } from '@/lib/use-page-title'

export default function AboutPage() {
  usePageTitle('About')

  return (
    <>
      <About index='01' first />
      <StackSection index='02' />
    </>
  )
}
