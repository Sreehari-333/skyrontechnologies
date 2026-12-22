import { Routes, Route, Navigate, useLocation } from 'react-router'
import PageTransition from './animations/PageTransition'
import Home from '../pages/Home'
import About from '../pages/About'
import Solutions from '../pages/Solutions'
import SolutionDetail from '../pages/SolutionDetail'
import Projects from '../pages/Projects'
import Contact from '../pages/Contact'

function NotFound() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-medium text-ink">Page not found</h1>
      <p className="mt-4 text-muted">The page you're looking for doesn't exist.</p>
    </section>
  )
}

export default function AnimatedRoutes() {
  const location = useLocation()

  return (
    <PageTransition>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Navigate to="/solutions" replace />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/solutions/:slug" element={<SolutionDetail />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </PageTransition>
  )
}
