import { AnimatePresence, motion } from 'motion/react'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { sections } from '../data/navigation'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { useTheme } from '../hooks/useTheme'

const ids = sections.map((s) => s.id)

export function Navbar() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const active = useActiveSection(ids, isHome)
  const { theme, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  // Lock page scroll while the mobile menu is open; close it with Escape.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const href = (id: string) => ({ pathname: '/', hash: `#${id}` })

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-line bg-bg/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <nav className="container-page flex h-16 items-center justify-between gap-4" aria-label="Main">
        <Link to="/" className="group flex items-center gap-2.5" aria-label={`${profile.name} — home`}>
          <span className="grid size-9 place-items-center rounded-lg bg-ink font-display text-lg text-bg italic transition group-hover:bg-accent">
            K
          </span>
          <span className="hidden font-display text-[17px] font-semibold whitespace-nowrap text-ink sm:block lg:hidden xl:block">{profile.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {sections.map((s, i) => {
            const isActive = active === s.id
            return (
              <li key={s.id}>
                <Link
                  to={href(s.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative block rounded-md px-2.5 py-2 text-[13px] font-medium transition ${
                    isActive ? 'text-accent' : 'text-ink/75 hover:text-accent'
                  }`}
                >
                  <span className="mr-1 font-mono text-[11px] text-accent/80">{String(i + 1).padStart(2, '0')}.</span>
                  {s.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-2.5 -bottom-0.5 h-0.5 origin-left rounded-full bg-accent transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={profile.cv}
            download={profile.cvFileName}
            className="hidden items-center gap-1.5 rounded-lg border border-accent px-3.5 py-1.5 text-[13px] font-semibold text-accent transition hover:bg-accent hover:text-white sm:inline-flex dark:hover:text-[#06201a]"
          >
            <Download className="size-3.5" aria-hidden="true" />
            Resume
          </a>
          <button
            type="button"
            onClick={toggle}
            className="grid size-9 place-items-center rounded-lg text-ink/75 transition hover:bg-tint hover:text-accent"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid size-9 place-items-center rounded-lg text-ink lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100dvh - 4rem)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-y-auto border-t border-line bg-bg lg:hidden"
          >
            <ul className="container-page flex flex-col py-6">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <Link
                    to={href(s.id)}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-3 border-b border-line/70 py-4 font-display text-2xl text-ink"
                  >
                    <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}.</span>
                    {s.label}
                  </Link>
                </li>
              ))}
              <li className="pt-6">
                <a href={profile.cv} download={profile.cvFileName} className="btn-primary w-full">
                  <Download className="size-4" aria-hidden="true" /> Download CV
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
