import { About, ClientProjects, Contact, StackSection } from '@/components/portfolio-sections'
import { usePageTitle } from '@/lib/use-page-title'

/** The home page: under the hero, a short about, the client work, the tech stack and the contact form */
export default function HomePage() {
  usePageTitle()

  return (
    <>
      <About index='01' preview />
      <ClientProjects index='02' more />
      <StackSection index='03' />
      <Contact index='04' />
    </>
  )
}
