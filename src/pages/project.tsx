import { Link, useParams } from 'react-router'
import { ArrowLeftIcon, ArrowUpRightIcon } from 'lucide-react'
import { MoreLink, Reveal } from '@/components/portfolio-sections'
import { ProjectMedia } from '@/components/project-card'
import { InkButton } from '@/components/ui/elias-author-hero'
import { ALL_PROJECTS, findProject } from '@/data/portfolio'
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
    { label: project.client ? 'Client' : 'Type', value: project.client ?? 'Personal project' },
    { label: 'Role', value: project.role ?? 'Designer and developer' },
    { label: 'Year', value: project.year }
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

        <Reveal className='ps-head'>
          <p className='ps-eyebrow'>
            <span className='ps-index'>{String(position + 1).padStart(2, '0')}</span>
            <span aria-hidden className='text-ea-accent'>
              /
            </span>
            {project.client ? 'Client work' : 'Personal project'}
          </p>
          <h1 className='ps-title font-ea-display'>{project.title}</h1>
        </Reveal>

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
          <p className='ps-eyebrow'>Next project</p>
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
