import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { About } from '../sections/About'
import { Certifications } from '../sections/Certifications'
import { Contact } from '../sections/Contact'
import { Education } from '../sections/Education'
import { Experience } from '../sections/Experience'
import { Hero } from '../sections/Hero'
import { Projects } from '../sections/Projects'
import { Skills } from '../sections/Skills'

export function Home() {
  const { hash } = useLocation()

  // When arriving from another page with /#section, scroll to it once rendered.
  useEffect(() => {
    document.title = 'Kishakya Gayathri — AI Undergraduate & Aspiring AI/ML Engineer'
    if (!hash) return
    const el = document.getElementById(hash.slice(1))
    if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' }))
  }, [hash])

  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Education />
      <Certifications />
      <Contact />
    </>
  )
}
