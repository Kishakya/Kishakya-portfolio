import { MotionConfig } from 'motion/react'
import { Route, Routes } from 'react-router-dom'
import { CursorFollower } from './components/CursorFollower'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { ProjectPage } from './pages/ProjectPage'

export default function App() {
  return (
    // reducedMotion="user" disables transform animations for visitors who prefer reduced motion.
    <MotionConfig reducedMotion="user">
      <CursorFollower />
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </MotionConfig>
  )
}
