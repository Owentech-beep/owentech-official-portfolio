import { ClientProjects, PersonalProjects } from '@/components/portfolio-sections'
import { usePageTitle } from '@/lib/use-page-title'

export default function ProjectsPage() {
  usePageTitle('Projects')

  return (
    <>
      <ClientProjects index='01' first />
      <PersonalProjects index='02' />
    </>
  )
}
