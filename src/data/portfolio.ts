import type { EliasPortrait } from '@/components/ui/elias-author-hero'
import type { Logo } from '@/components/ui/logo-marquee'
import heroStudio from '@/assets/hero-studio.webp'

/**
 * Everything on the site comes from this file and projects.ts (the projects): edit the details here (education,
 * courses, links) and the pages update themselves.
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

/** The logo marquee in the Tech stack section; the SVGs live in public/logos (from Simple Icons), in each brand's colour */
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
