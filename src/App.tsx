import { createBrowserRouter, RouterProvider } from 'react-router'
import { SiteLayout } from '@/components/site-layout'
import HomePage from '@/pages/home'
import AboutPage from '@/pages/about'
import EducationPage from '@/pages/education'
import ProjectsPage from '@/pages/projects'
import ProjectPage from '@/pages/project'
import ContactPage from '@/pages/contact'
import NotFoundPage from '@/pages/not-found'

/** The site's pages. Every page renders inside SiteLayout (navbar or hero on top, footer below) */
const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/education', element: <EducationPage /> },
      { path: '/projects', element: <ProjectsPage /> },
      { path: '/projects/:slug', element: <ProjectPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> }
    ]
  }
])

export default function App() {
  return <RouterProvider router={router} />
}
