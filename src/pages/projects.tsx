import { ClientProjects, PersonalProjects, SaasProducts } from '@/components/portfolio-sections'
import { usePageTitle } from '@/lib/use-page-title'

export default function ProjectsPage() {
  usePageTitle('Projects')

  return (
    <>
      <ClientProjects index='01' first />
      <SaasProducts index='02' />
      <PersonalProjects index='03' />
    </>
  )
}
