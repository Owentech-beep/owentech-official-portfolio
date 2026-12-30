import type { EliasBook } from '@/components/ui/elias-author-hero'

/** The projects: client work, my own SaaS products and personal projects. Edit them here and the pages follow. */

export type Project = {
  /** The project's page: /projects/<slug>. Lowercase words joined by hyphens, unique across all projects */
  slug: string
  title: string
  /** The title broken into short lines for the book cover in the hero */
  coverLines: string[]
  year: string
  summary: string
  stack: string[]
  /** Client name, for client work */
  client?: string
  /** Your role on the project */
  role?: string
  /** Where the launch stands, for my own SaaS products */
  status?: string
  /** The outcome, in a line */
  result?: string
  /**
   * A screenshot for the project card, served from public/projects/ (WebP, about 1600 x 1000, top of the page).
   * Until the file exists the card shows a cover in the project's colours.
   */
  image?: string
  links: { label: string; href: string }[]
  /** Cover illustration and colours used when the project appears in the hero's book carousel */
  art: EliasBook['art']
  colors: EliasBook['colors']
}

export const PERSONAL_PROJECTS: Project[] = [
  {
    slug: 'fitlife-blog',
    title: 'My FitLife Blog',
    image: '/projects/fitlife-blog.webp',
    coverLines: ['FitLife', 'blog'],
    year: '2026',
    summary:
      'A fitness and healthy-living platform exploring training, nutrition and wellbeing through informative articles and an accessible user experience.',
    stack: ['React', 'JavaScript', 'Tailwind CSS'],
    links: [{ label: 'Live', href: 'https://fitlife-blog.onrender.com' }],
    art: 'days',
    colors: { cover: '#d3e6f1', type: '#171412', spine: '#a3c8de' }
  },
  {
    slug: 'oscar-ai',
    title: 'OSCAR AI Agency OS',
    image: '/projects/oscar-ai.webp',
    coverLines: ['Oscar', 'AI agent'],
    year: '2026',
    summary:
      'An AI-powered agency management platform designed to understand natural-language requests and assist with business operations, including lead management, invoicing, email workflows and business activity tracking.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'OpenAI Agents SDK', 'JavaScript'],
    links: [{ label: 'Code', href: 'https://github.com/Owentech-beep' }],
    art: 'lamp',
    colors: { cover: '#e2daf0', type: '#171412', spine: '#b4a6d8' }
  }
]

export const CLIENT_PROJECTS: Project[] = [
  {
    slug: 'team-savage',
    title: 'TEAM SAVAGE E-Commerce',
    image: '/projects/team-savage.webp',
    coverLines: ['Team', 'Savage'],
    client: 'TEAM SAVAGE',
    role: 'Full-Stack Developer',
    year: '2026',
    summary:
      'A full-stack e-commerce platform for a fitness apparel brand, featuring product catalogues, shopping cart functionality, order management, administrative tools and payment integration.',
    stack: ['Node.js', 'Express.js', 'EJS', 'JavaScript', 'Bootstrap 5', 'CSS'],
    links: [{ label: 'Visit', href: 'https://teamsavage.online/' }],
    art: 'sunrise',
    colors: { cover: '#f8dccb', type: '#171412', spine: '#ff9f80' }
  },
  {
    slug: 'iron-culture',
    title: 'IRON CULTURE E-Commerce',
    image: '/projects/iron-culture.webp',
    coverLines: ['Iron', 'Culture'],
    client: 'IRON CULTURE',
    role: 'Full-Stack Developer',
    year: '2026',
    summary:
      'An e-commerce platform developed for a sports nutrition and supplement retailer, featuring product management, customer ordering, authentication, order processing and payment integration.',
    stack: ['Node.js', 'Express.js', 'EJS', 'JavaScript', 'PostgreSQL', 'CSS'],
    links: [{ label: 'Visit', href: 'https://ironculturesubs.co.za/' }],
    art: 'path',
    colors: { cover: '#d3e3d2', type: '#171412', spine: '#8fb59a' }
  },
  {
    slug: 'mak-solutions',
    title: 'MAK SOLUTIONS',
    image: '/projects/mak-solutions.webp',
    coverLines: ['Mak', 'Solutions'],
    client: 'MAK SOLUTIONS',
    role: 'Frontend Developer',
    year: '2026',
    summary:
      'A responsive business website developed for a short-term financial services provider, focusing on service presentation, customer enquiries and a professional digital presence.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5', 'AOS'],
    links: [{ label: 'Visit', href: 'https://maksolutions.co.za/' }],
    art: 'days',
    colors: { cover: '#d3e6f1', type: '#171412', spine: '#a3c8de' }
  }
]

/** My own software products, sold as subscriptions. Add a link to `links` once a product has a public address */
export const SAAS_PRODUCTS: Project[] = [
  {
    slug: 'owentech-hr',
    title: 'OwenTech HR',
    image: '/projects/owentech-hr.webp',
    coverLines: ['Owen', 'Tech', 'HR'],
    status: 'Launching soon',
    role: 'Full-Stack Developer',
    year: '2026',
    summary:
      "An HR assistant for South African companies. Employees ask a question and get an answer from their company's own documents, with its source, or send a request to HR when a person is needed. Each company has its own private workspace.",
    stack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'Supabase', 'Claude API'],
    links: [],
    art: 'path',
    colors: { cover: '#d3e3d2', type: '#171412', spine: '#8fb59a' }
  },
  {
    slug: 'minesafe-ai',
    title: 'MineSafe AI',
    image: '/projects/minesafe-ai.webp',
    coverLines: ['Mine', 'Safe', 'AI'],
    status: 'Launching soon',
    role: 'Full-Stack Developer',
    year: '2026',
    summary:
      'Safety records for South African mines and quarries: inspections that work without signal, incident reports, corrective actions with a second signature, and the evidence for a Section 54 or 55 notice in one pack.',
    stack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Tailwind CSS', 'MapLibre'],
    links: [],
    art: 'sunrise',
    colors: { cover: '#f8e3bd', type: '#171412', spine: '#f0a93b' }
  }
]

/** Every project, client work first: the order of the project pages' "next project" links */
export const ALL_PROJECTS: Project[] = [...CLIENT_PROJECTS, ...SAAS_PRODUCTS, ...PERSONAL_PROJECTS]

export function findProject(slug: string | undefined) {
  return ALL_PROJECTS.find(project => project.slug === slug)
}

/** What kind of project it is, as its page and its book in the hero label it */
export function projectKind(project: Project) {
  if (project.client) return 'Client work'
  return SAAS_PRODUCTS.includes(project) ? 'SaaS product' : 'Personal project'
}

/** The hero's book carousel shows your work: client projects first, then SaaS products, then personal projects */
export const FEATURED: EliasBook[] = [
  ...CLIENT_PROJECTS.map((project, index) => toBook(project, index === 0 ? 'Latest client work' : projectKind(project))),
  ...[...SAAS_PRODUCTS, ...PERSONAL_PROJECTS].map(project => toBook(project, projectKind(project)))
]

function toBook(project: Project, label: string): EliasBook {
  return {
    label,
    title: project.title,
    coverLines: project.coverLines,
    topics: project.stack.slice(0, 3),
    art: project.art,
    colors: project.colors,
    chapter: project.client ? `For ${project.client}` : `Built in ${project.year}`,
    chapterTitle: project.title,
    text: project.summary
  }
}
