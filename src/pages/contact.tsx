import { Contact } from '@/components/portfolio-sections'
import { usePageTitle } from '@/lib/use-page-title'

export default function ContactPage() {
  usePageTitle('Contact')

  return <Contact index='01' first />
}
