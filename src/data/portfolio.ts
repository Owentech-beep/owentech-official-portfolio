import type { EliasBook, EliasPortrait } from '@/components/ui/elias-author-hero'
import type { Logo } from '@/components/ui/logo-marquee'
import heroStudio from '@/assets/hero-studio.webp'

/**
 * Everything on the site comes from this file: edit the details here (education, projects, links) and the pages
 * update themselves.
 */

export const PROFILE = {
  first: 'Owen',
  last: 'Makhuwila',
  email: 'owenlehlohonolo636@gmail.com',
  location: 'South Africa',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Owentech-beep' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/owen-makhuwila-3772a5428/' },
    { label: 'Instagram', href: 'https://www.instagram.com/owen_can_code/?hl=en' }
  ]
}

/**
 * Your CV, served from public/. Put the PDF at public/owen-makhuwila-cv.pdf (or change the path here).
 * fileName is the name it is saved under when someone downloads it.
 */
export const CV = {
  href: '/owen-makhuwila-cv.pdf',
  fileName: 'Owen-Makhuwila-CV.pdf',
  label: 'Download my CV'
}

/**
 * The contact form posts to FormSubmit (formsubmit.co), which emails each message to PROFILE.email. The very first
 * message triggers an activation email from FormSubmit: click its link once and every message after that arrives.
 */
export const CONTACT = {
  endpoint: `https://formsubmit.co/ajax/${PROFILE.email}`,
  subject: 'New message from your portfolio'
}

/**
 * Your photo in the hero: a transparent cut-out (src/assets/hero-studio.webp) that stands on the hero's bottom edge,
 * in front of the name, centred over the last name. Set width and height to the file's size. Add more photos to the
 * list and they take turns, in order.
 */
export const PORTRAITS: EliasPortrait[] = [
  {
    src: heroStudio,
    width: 568,
    height: 945,
    alt: 'Owen Makhuwila in a dark wool coat and glasses'
  }
]

export const ABOUT = {
  statement: 'I build thoughtful software that turns complex problems into simple, reliable experiences.',
  paragraphs: [
    'I am Owen Makhuwila, a software developer based in South Africa, focused on designing and developing modern web applications, digital products and intelligent software solutions.',
    'My work spans both frontend and backend development, combining intuitive user interfaces with scalable architectures, well-structured APIs and reliable data systems. I approach every project with an emphasis on performance, usability, maintainability and long-term value.',
    'Beyond client projects, I keep exploring emerging technologies and building independent products to strengthen my engineering skills, experiment with new ideas and push the boundaries of what I can create.'
  ],
  facts: [
    { label: 'Based in', value: 'South Africa' },
    { label: 'Focus', value: 'Full-stack web' },
    { label: 'Studying', value: 'Computer Science, TUT' },
    { label: 'Status', value: 'Open to work' }
  ]
}

export type Education = {
  period: string
  qualification: string
  institution: string
  description: string
}

// Most recent first
export const EDUCATION: Education[] = [
  {
    period: 'In progress',
    qualification: 'Diploma in Computer Science',
    institution: 'Tshwane University of Technology',
    description: 'Programming, software development, databases and networks.'
  },
  {
    period: '2025',
    qualification: 'Millwright',
    institution: 'Mechatronics Development Academy',
    description: 'Installing, maintaining and repairing mechanical and electrical machinery.'
  },
  {
    period: '2023',
    qualification: 'N6 Diploma in Chemical Engineering',
    institution: 'Flavius Mareka TVET College',
    description: 'Chemical plant operations, process control, chemistry and engineering mathematics.'
  }
]

export type Course = {
  title: string
  instructor: string
  platform: string
  description: string
}

// Online courses and bootcamps, most recent first
export const COURSES: Course[] = [
  {
    title: 'Master Agentic Engineering: Build AI Agents',
    instructor: 'Arnold Oberleiter',
    platform: 'Udemy',
    description:
      'Building AI agents with Claude Code, OpenClaw, Codex, Cursor, Antigravity, Python, React and MCP.'
  },
  {
    title: 'The Complete Full-Stack Web Development Bootcamp',
    instructor: 'Dr. Angela Yu',
    platform: 'Udemy',
    description:
      'Front-end and back-end web development: HTML, CSS, JavaScript, React, Node.js, Express, databases and APIs.'
  },
  {
    title: 'Java Programming Masterclass',
    instructor: 'Tim Buchalka',
    platform: 'Udemy',
    description:
      'Real-world experience with object-oriented programming, coding exercises and problem-solving for job-ready Java development skills.'
  }
]

/** The logo marquee in the Tech stack section; the SVGs live in public/logos (from Simple Icons) */
export const TECH_LOGOS: Logo[] = [
  { src: '/logos/react.svg', alt: 'React', label: 'React' },
  { src: '/logos/javascript.svg', alt: 'JavaScript', label: 'JavaScript' },
  { src: '/logos/openjdk.svg', alt: 'Java', label: 'Java' },
  { src: '/logos/vite.svg', alt: 'Vite', label: 'Vite' },
  { src: '/logos/figma.svg', alt: 'Figma', label: 'Figma' },
  { src: '/logos/mongodb.svg', alt: 'MongoDB', label: 'MongoDB' },
  { src: '/logos/postgresql.svg', alt: 'PostgreSQL', label: 'PostgreSQL' },
  { src: '/logos/express.svg', alt: 'Express.js', label: 'Express.js' },
  { src: '/logos/css.svg', alt: 'CSS', label: 'CSS' },
  { src: '/logos/tailwindcss.svg', alt: 'Tailwind CSS', label: 'Tailwind CSS' },
  { src: '/logos/vercel.svg', alt: 'Vercel', label: 'Vercel' },
  { src: '/logos/render.svg', alt: 'Render', label: 'Render' },
  { src: '/logos/html5.svg', alt: 'HTML', label: 'HTML' }
]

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

/** Every project, client work first: the order of the project pages' "next project" links */
export const ALL_PROJECTS: Project[] = [...CLIENT_PROJECTS, ...PERSONAL_PROJECTS]

export function findProject(slug: string | undefined) {
  return ALL_PROJECTS.find(project => project.slug === slug)
}

/** The hero's book carousel shows your work: client projects first, then personal ones */
export const FEATURED: EliasBook[] = [
  ...CLIENT_PROJECTS.map((project, index) => toBook(project, index === 0 ? 'Latest client work' : 'Client work')),
  ...PERSONAL_PROJECTS.map(project => toBook(project, 'Personal project'))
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

export const LETTER = {
  eyebrow: 'A letter to tomorrow',
  greeting: 'Dear tomorrow,',
  stamp: 'Seal & send',
  postmark: 'Tomorrow',
  seal: 'O',
  sealing: 'Sealed for tomorrow',
  messages: [
    'I will ship one small thing before I start something new.',
    'I will write the test first and thank myself later.',
    'I will read the docs before I open ten tabs of answers.',
    'I will leave the codebase a little cleaner than I found it.'
  ],
  counter: 'Letter'
}
