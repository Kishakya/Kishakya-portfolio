import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export function NotFound() {
  useEffect(() => {
    document.title = 'Page not found — Kishakya Gayathri'
  }, [])
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-start justify-center pt-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold">This page doesn’t exist.</h1>
      <p className="mt-3 text-body">The link may be outdated. Everything lives on the home page.</p>
      <Link to="/" className="btn-primary mt-8">
        Back to home
      </Link>
    </section>
  )
}
