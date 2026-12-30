import { About, ClientProjects, Contact, SaasProducts, StackSection } from '@/components/portfolio-sections'
import { usePageTitle } from '@/lib/use-page-title'

/** The home page: under the hero, a short about, the client work, my SaaS products, the tech stack and the contact form */
export default function HomePage() {
  usePageTitle()

  return (
    <>
      <About index='01' preview />
      <ClientProjects index='02' more />
      <SaasProducts index='03' />
      <StackSection index='04' />
      <Contact index='05' />
    </>
  )
}
