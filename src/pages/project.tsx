import { Link, useParams } from 'react-router'
import { ArrowLeftIcon, ArrowUpRightIcon } from 'lucide-react'
import { Eyebrow, MoreLink, Reveal } from '@/components/portfolio-sections'
import { ProjectMedia } from '@/components/project-card'
import { InkButton } from '@/components/ui/elias-author-hero'
import { SplitMaskText } from '@/components/ui/split-mask-text'
import { ALL_PROJECTS, findProject, projectKind } from '@/data/projects'
import { usePageTitle } from '@/lib/use-page-title'
import NotFoundPage from '@/pages/not-found'

/** One project's page, at /projects/:slug: the screenshot, what it is, who it was for, what it was built with */
export default function ProjectPage() {
  const { slug } = useParams()
  const project = findProject(slug)
  usePageTitle(project?.title)

  if (!project) return <NotFoundPage />

  const position = ALL_PROJECTS.indexOf(project)
  const next = ALL_PROJECTS[(position + 1) % ALL_PROJECTS.length]
  const links = project.links.filter(link => link.href !== '#')

  const meta = [
    { label: project.client ? 'Client' : 'Type', value: project.client ?? projectKind(project) },
    { label: 'Role', value: project.role ?? 'Designer and developer' },
    { label: 'Year', value: project.year },
    ...(project.status ? [{ label: 'Status', value: project.status }] : [])
  ]

  return (
    <article className='ps-section pp-page'>
      <div className='ps-wrap'>
        <Reveal>
          <Link to='/projects' className='ea-link pp-back'>
            <ArrowLeftIcon aria-hidden className='size-4' strokeWidth={2} />
            All projects
          </Link>
        </Reveal>

        <div className='ps-head'>
          <Reveal>
            <Eyebrow index={String(position + 1).padStart(2, '0')}>
              {projectKind(project)}
            </Eyebrow>
          </Reveal>
          <h1 className='ps-title font-ea-display'>
            <SplitMaskText key={project.slug} text={project.title} delay={0.1} />
          </h1>
        </div>

        <Reveal delay={0.1} className='pp-media pc-media'>
          <ProjectMedia project={project} eager />
        </Reveal>

        <div className='pp-body'>
          <Reveal delay={0.15}>
            <dl className='ps-facts pp-facts'>
              {meta.map(item => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.2} className='pp-text'>
            <p className='ps-statement pp-summary'>{project.summary}</p>

            <h2 className='pp-label'>Built with</h2>
            <ul className='pc-tags pp-tags'>
              {project.stack.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            {links.length > 0 && (
              <div className='pp-links'>
                {links.map(link => (
                  <a key={link.label} href={link.href} target='_blank' rel='noreferrer' className='ea-link pp-link'>
                    {link.label}
                    <ArrowUpRightIcon aria-hidden className='size-4' strokeWidth={2} />
                  </a>
                ))}
              </div>
            )}
          </Reveal>
        </div>

        <Reveal className='pp-next'>
          <Eyebrow>Next project</Eyebrow>
          <div className='pp-next-row'>
            <Link to={`/projects/${next.slug}`} className='pp-next-title font-ea-display'>
              {next.title}
            </Link>
            <InkButton label='View' href={`/projects/${next.slug}`} icon='right' />
          </div>
          <MoreLink to='/contact'>Have a project like this? Get in touch</MoreLink>
        </Reveal>
      </div>
    </article>
  )
}
