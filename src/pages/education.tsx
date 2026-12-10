import { EducationSection } from '@/components/portfolio-sections'
import { usePageTitle } from '@/lib/use-page-title'

export default function EducationPage() {
  usePageTitle('Education')

  return <EducationSection index='01' first />
}
